import { catchAsync } from "../utils/catch-async.js";
import * as factory from "./handlerFactory.js";
import Employer from "../models/employer.js";
import JobPost from "../models/jobpost.js";
import Talent from "../models/talent.js";
import { AppError } from "../utils/app-error.js";
import APIFeatures from "../utils/app-features.js";

export const getEmployerProfile = catchAsync(async (req, res, next) => {
  const employerId = req.user.employerProfile?._id || req.user.employerProfile;
  
  if (!employerId) {
    return next(new AppError("Employer profile not found for the current user", 404));
  }

  const stats = await JobPost.aggregate([
    { $match: { employerId: employerId } },
    {
      $group: {
        _id: null,
        totalJobs: { $sum: 1 },
        activeJobs: {
          $sum: { $cond: [{ $eq: ["$status", "Open"] }, 1, 0] },
        },
        avgTimeToHire: {
          $avg: {
            $divide: [
              { $subtract: ["$filledAt", "$createdAt"] },
              1000 * 60 * 60 * 24,
            ],
          },
        },
      },
    },
  ]);
  
  res.status(200).json({
    status: "success",
    data: {
      stats: stats[0] || { totalJobs: 0, activeJobs: 0, avgTimeToHire: 0 },
    },
  });
});

export const updateEmployerPrefs = catchAsync(async (req, res, next) => {
  const employerId = req.user.employerProfile;
  if (!employerId) {
    return next(
      new AppError("Employer profile not found for the current user", 404)
    );
  }

  req.params.id = employerId;

  factory.updateOne(Employer)(req, res, next);
});

export const getAllEmployerJobs = catchAsync(async (req, res, next) => {
  console.log('getAllEmployerJobs called with user:', {
    userId: req.user._id,
    userRole: req.user.role,
    employerProfile: req.user.employerProfile,
    employerProfileId: req.user.employerProfile?._id
  });

  const employerId = req.user.employerProfile?._id || req.user.employerProfile;
  
  if (!employerId) {
    console.log('No employer profile found for user:', req.user._id);
    return res.status(200).json({
      status: "success",
      results: 0,
      data: {
        data: [],
      },
    });
  }
  
  console.log('Searching for jobs with employerId:', employerId);
  
  // Create a filter object with the employerId
  const filter = { employerId: employerId };
  
  // Create the query with the filter
  const features = new APIFeatures(JobPost.find(filter), req.query)
    .filter()
    .sort()
    .limitFields()
    .paginate();

  const docs = await features.query;
  
  console.log(`Found ${docs.length} jobs for employer ${employerId}`);

  res.status(200).json({
    status: "success",
    results: docs.length,
    data: {
      data: docs,
    },
  });
});

export const getMatchTalents = catchAsync(async (req, res, next) => {
  const jobPosts = await JobPost.find({ employerId: req.user.employerProfile });

  if (!jobPosts.length) {
    return res.status(200).json({ status: "success", data: [] });
  }

  // Prepare job post criteria for aggregation
  const jobCriteria = jobPosts.map(job => ({
    skills: job.requiredSkills,
    location: job.location,
    experience: job.experience,
    jobId: job._id
  }));

  // Build $or conditions for aggregation
  const orConditions = jobCriteria.map(job => ({
    $and: [
      { skills: { $in: job.skills } },
      { location: job.location }
    ]
  }));

  // Aggregation pipeline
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
        experienceMatch: "$matches.experienceMatch"
      }
    }
  ]);

  res.status(200).json({
    status: "success",
    data: talents,
  });
});

export const applyToJob = catchAsync(async (req, res, next) => {
  const talentId = req.user.talentProfile;
  const jobId = req.params.id;

  const talent = await Talent.findById(talentId);
  if (!talent) return next(new AppError('Talent profile not found', 404));
  

  const job = await JobPost.findById(jobId);
  if (!job) return next(new AppError('Job not found', 404));
  if (job.status !== 'Open') {
    return next(new AppError('Job is no longer available', 400));
  }

  if (job.matchedTalents.includes(talentId)) {
    return next(new AppError('Already applied to this job', 400));
  }

  const updatedJob = await JobPost.findByIdAndUpdate(
    jobId,
    { $addToSet: { matchedTalents: talentId } }, // $addToSet prevents duplicates
    { new: true }
  );

  res.status(200).json({
    status: 'success',
    data: {
      jobId: updatedJob._id,
      applicationDate: new Date()
    }
  });
});

export const toggleVisibility = catchAsync(async (req, res, next) => {
  const talentId = req.user.talentProfile;

  const talent = await Talent.findById(talentId);
  if (!talent) {
    return next(new AppError('Talent profile not found', 404));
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

export const createEmployerProfile = catchAsync(async (req, res, next) => {
  // Check if user already has an employer profile
  if (req.user.employerProfile) {
    return next(new AppError("Employer profile already exists for this user", 400));
  }

  // Check if user has the correct role
  if (req.user.role !== 'employer') {
    return next(new AppError("Only users with employer role can create employer profiles", 403));
  }

  const { industry, hiringPreferences } = req.body;

  // Create employer profile
  const employerProfile = await Employer.create({
    userId: req.user._id,
    industry: industry || 'Other',
    hiringPreferences: hiringPreferences || {
      skills: [],
      locationPreference: 'Remote'
    }
  });

  // Link employer profile to user
  req.user.employerProfile = employerProfile._id;
  await req.user.save({ validateBeforeSave: false });

  res.status(201).json({
    status: "success",
    data: {
      employerProfile
    },
  });
});