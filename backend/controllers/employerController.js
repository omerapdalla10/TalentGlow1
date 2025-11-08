import { catchAsync } from "../utils/catch-async.js";
import { AppError } from "../utils/app-error.js";
import Employer from "../models/employer.js";
import JobPost from "../models/jobpost.js"; // Hubi inaad haysato model-kan
import Talent from "../models/talent.js";   // Hubi inaad haysato model-kan
import APIFeatures from "../utils/app-features.js"; // Hubi inuu APIFeatures sax yahay
import * as factory from "./handlerFactory.js"; // Haddii aad isticmaalayso factory functions

// --- Create Employer Profile ---
export const createEmployerProfile = catchAsync(async (req, res, next) => {
    if (req.user.role !== 'employer') {
        return next(new AppError("Kaliya user-ka leh doorka 'employer' ayaa abuuri kara profile-ka loo-shaqeeyaha.", 403));
    }

    if (req.user.employerProfile) {
        return next(new AppError("Profile-ka loo-shaqeeyaha horay ayuu u jiraa user-kan.", 400));
    }

    const { industry, hiringPreferences, companyName, companyDescription, companyWebsite, contactEmail, contactPhone } = req.body;

    const employerProfile = await Employer.create({
        userId: req.user._id,
        industry: industry || 'Other',
        companyName,
        companyDescription,
        companyWebsite,
        contactEmail,
        contactPhone,
        hiringPreferences: hiringPreferences || {
            skills: [],
            locationPreference: 'Remote'
        }
    });

    req.user.employerProfile = employerProfile._id;
    await req.user.save({ validateBeforeSave: false }); // validateBeforeSave: false waxaa la isticmaalaa haddii user model-ka uu qabo validation aadan hadda u baahnayn

    res.status(201).json({
        status: "success",
        data: {
            employerProfile
        },
    });
});

// --- Get Employer Profile ---
export const getEmployerProfile = catchAsync(async (req, res, next) => {
    const employerProfile = req.user.employerProfile;

    if (!employerProfile) {
        return next(new AppError("Ma jiro profile loo-shaqeeye ah user-kan. Fadlan mid abuur.", 404));
    }

    const stats = await JobPost.aggregate([
        { $match: { employerId: employerProfile._id } },
        {
            $group: {
                _id: null,
                totalJobs: { $sum: 1 },
                activeJobs: {
                    $sum: { $cond: [{ $eq: ["$status", "Open"] }, 1, 0] },
                },
                avgTimeToHire: {
                    $avg: {
                        $cond: [
                            { $and: ["$filledAt", { $ne: ["$filledAt", null] }] },
                            { $divide: [{ $subtract: ["$filledAt", "$createdAt"] }, 1000 * 60 * 60 * 24] },
                            null
                        ]
                    },
                },
            },
        },
    ]);

    res.status(200).json({
        status: "success",
        data: {
            employerProfile: employerProfile,
            stats: stats[0] || { totalJobs: 0, activeJobs: 0, avgTimeToHire: null },
        },
    });
});

// --- Update Employer Preferences ---
export const updateEmployerPrefs = catchAsync(async (req, res, next) => {
    const employerProfile = req.user.employerProfile;

    if (!employerProfile) {
        return next(new AppError("Ma jiro profile loo-shaqeeye ah user-kan.", 404));
    }

    req.params.id = employerProfile._id;

    factory.updateOne(Employer)(req, res, next);
});

// --- Get All Jobs Posted by Employer ---
export const getAllEmployerJobs = catchAsync(async (req, res, next) => {
    const employerProfile = req.user.employerProfile;

    if (!employerProfile) {
        return res.status(200).json({
            status: "success",
            results: 0,
            data: {
                data: [],
            },
        });
    }

    const filter = { employerId: employerProfile._id };

    const features = new APIFeatures(JobPost.find(filter), req.query)
        .filter()
        .sort()
        .limitFields()
        .paginate();

    const docs = await features.query;

    res.status(200).json({
        status: "success",
        results: docs.length,
        data: {
            data: docs,
        },
    });
});

// --- Get All Talents Matched to Employer's Job Posts ---
export const getMatchTalents = catchAsync(async (req, res, next) => {
    const employerProfile = req.user.employerProfile;

    if (!employerProfile) {
        return res.status(200).json({ status: "success", data: [] });
    }

    const jobPosts = await JobPost.find({ employerId: employerProfile._id });

    if (!jobPosts.length) {
        return res.status(200).json({ status: "success", data: [] });
    }

    const jobCriteria = jobPosts.map(job => ({
        skills: job.requiredSkills,
        location: job.location,
        experience: job.experience,
        jobId: job._id
    }));

    const orConditions = jobCriteria.map(job => ({
        $and: [
            { skills: { $in: job.skills } },
            { location: job.location }
        ]
    }));

    const talents = await Talent.aggregate([
        { $match: { $or: orConditions } },
        {
            $addFields: {
                matches: {
                    $map: {
                        input: jobCriteria,
                        as: "job",
                        in: {
                            jobId: "$$job.jobId",
                            matchingSkills: {
                                $size: {
                                    $setIntersection: ["$skills", "$$job.skills"]
                                }
                            },
                            totalSkills: { $size: "$$job.skills" },
                            allSkillsMatch: {
                                $eq: [
                                    { $size: { $setIntersection: ["$skills", "$$job.skills"] } },
                                    { $size: "$$job.skills" }
                                ]
                            },
                            locationMatch: { $eq: ["$location", "$$job.location"] },
                            experienceMatch: { $gte: ["$experience", "$$job.experience"] }
                        }
                    }
                }
            }
        },
        { $unwind: "$matches" },
        {
            $addFields: {
                rating: {
                    $cond: [
                        {
                            $and: [
                                "$matches.allSkillsMatch",
                                "$matches.locationMatch",
                                "$matches.experienceMatch"
                            ]
                        },
                        5,
                        {
                            $cond: [
                                { $and: ["$matches.locationMatch", { $gt: ["$matches.matchingSkills", 0] }] },
                                { $min: ["$matches.matchingSkills", 5] },
                                0
                            ]
                        }
                    ]
                }
            }
        },
        { $match: { rating: { $gt: 0 } } },
        {
            $project: {
                _id: 0,
                talent: "$_id",
                jobPost: "$matches.jobId",
                rating: 1,
                matchingSkills: "$matches.matchingSkills",
                totalSkills: "$matches.totalSkills",
                experienceMatch: "$matches.experienceMatch",
                // Halkan waxaad ku dari kartaa fields-ka kale ee talent-ka sida magaca, email, iwm.
                // name: '$name',
                // email: '$email'
            }
        }
    ]);

    res.status(200).json({
        status: "success",
        data: talents,
    });
});

// --- Apply to Job (This function is for Talents, should be in a Talent Controller) ---
export const applyToJob = catchAsync(async (req, res, next) => {
    if (req.user.role !== 'talent') {
        return next(new AppError("Kaliya user-ka leh doorka 'talent' ayaa codsan kara shaqo.", 403));
    }

    const talentId = req.user.talentProfile;
    const jobId = req.params.id;

    if (!talentId) {
        return next(new AppError('Profile-ka talent-ka lama helin user-kan.', 404));
    }

    const talent = await Talent.findById(talentId);
    if (!talent) return next(new AppError('Profile-ka talent-ka lama helin', 404));

    const job = await JobPost.findById(jobId);
    if (!job) return next(new AppError('Shaqada lama helin', 404));
    if (job.status !== 'Open') {
        return next(new AppError('Shaqada hadda ma bannaana', 400));
    }

    if (job.matchedTalents.includes(talentId)) {
        return next(new AppError('Horey ayaad u codsatay shaqadan', 400));
    }

    const updatedJob = await JobPost.findByIdAndUpdate(
        jobId,
        { $addToSet: { matchedTalents: talentId } },
        { new: true, runValidators: true }
    );

    res.status(200).json({
        status: 'success',
        data: {
            jobId: updatedJob._id,
            applicationDate: new Date()
        }
    });
});

// --- Toggle Talent Visibility (This function is for Talents, should be in a Talent Controller) ---
export const toggleVisibility = catchAsync(async (req, res, next) => {
    if (req.user.role !== 'talent') {
        return next(new AppError("Kaliya user-ka leh doorka 'talent' ayaa beddeli kara muuqaalkiisa.", 403));
    }

    const talentId = req.user.talentProfile;

    if (!talentId) {
        return next(new AppError('Profile-ka talent-ka lama helin user-kan.', 404));
    }

    const talent = await Talent.findById(talentId);
    if (!talent) {
        return next(new AppError('Profile-ka talent-ka lama helin', 404));
    }

    talent.isReadyToWork = !talent.isReadyToWork;
    await talent.save();

    res.status(200).json({
        status: 'success',
        data: {
            isReadyToWork: talent.isReadyToWork,
            updatedAt: talent.updatedAt
        }
    });
});

// --- Get Talents for a Specific Job ---
export const getTalentsForJob = catchAsync(async (req, res, next) => {
    const employerProfile = req.user.employerProfile;
    const jobId = req.params.jobId;

    if (!employerProfile) {
        return next(new AppError("Ma jiro profile loo-shaqeeye ah user-kan. Fadlan mid abuur.", 404));
    }

    // Verify the job belongs to this employer
    const job = await JobPost.findOne({ 
        _id: jobId, 
        employerId: employerProfile._id 
    });

    if (!job) {
        return next(new AppError("Shaqada lama helin ama ma leedahay awood aragtiisa.", 404));
    }

    // Get all talents who applied to this job
    const talents = await Talent.find({
        _id: { $in: job.matchedTalents }
    }).populate({
        path: 'userId',
        select: 'fullName email'
    });

    // Calculate match scores for each talent
    const talentsWithScores = talents.map(talent => {
        const matchingSkills = talent.skills.filter(skill => 
            job.requiredSkills.includes(skill)
        );
        
        const skillsScore = job.requiredSkills.length > 0 
            ? (matchingSkills.length / job.requiredSkills.length) * 100 
            : 0;

        const locationMatch = talent.location === job.location;
        const experienceMatch = talent.experience >= job.experience;
        const salaryMatch = talent.expectedSalary <= job.budget;

        let totalScore = 0;
        let matchReasons = [];

        // Skills matching (40% weight)
        if (skillsScore > 0) {
            totalScore += (skillsScore * 0.4);
            matchReasons.push(`Skills: ${matchingSkills.join(', ')}`);
        }

        // Location matching (20% weight)
        if (locationMatch) {
            totalScore += 20;
            matchReasons.push('Location match');
        }

        // Experience matching (20% weight)
        if (experienceMatch) {
            totalScore += 20;
            matchReasons.push('Experience match');
        }

        // Salary matching (20% weight)
        if (salaryMatch) {
            totalScore += 20;
            matchReasons.push('Salary within budget');
        }

        return {
            _id: talent._id,
            name: talent.userId.fullName,
            email: talent.userId.email,
            skills: talent.skills,
            experience: talent.experience,
            location: talent.location,
            expectedSalary: talent.expectedSalary,
            employmentType: talent.employmentType,
            availability: talent.availability,
            educationLevel: talent.educationLevel,
            languages: talent.languages,
            screeningStatus: talent.screeningStatus,
            isReadyToWork: talent.isReadyToWork,
            portfolioUrl: talent.portfolioUrl,
            workPreferences: talent.workPreferences,
            matchScore: Math.round(totalScore),
            matchReasons,
            matchingSkills,
            totalRequiredSkills: job.requiredSkills.length,
            appliedAt: job.createdAt // This would need to be tracked separately in a real app
        };
    });

    // Sort by match score (highest first)
    talentsWithScores.sort((a, b) => b.matchScore - a.matchScore);

    res.status(200).json({
        status: "success",
        data: {
            job: {
                _id: job._id,
                title: job.title,
                description: job.description,
                requiredSkills: job.requiredSkills,
                experience: job.experience,
                budget: job.budget,
                location: job.location,
                employmentType: job.employmentType,
                status: job.status,
                createdAt: job.createdAt
            },
            talents: talentsWithScores,
            totalApplicants: talentsWithScores.length
        }
    });
});