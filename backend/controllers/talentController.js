import mongoose from 'mongoose';
import { catchAsync } from "../utils/catch-async.js";
import * as factory from "./handlerFactory.js";
import JobPost from "../models/jobpost.js";
import Talent from "../models/talent.js";
import { AppError } from "../utils/app-error.js";
import pick from 'lodash/pick.js';

// Matching Logic Function
const matchTalentToJobs = async (talentId) => {
  try {
    // 1. Ka soo qaado talent data-ka database-ka
    const talent = await Talent.findById(talentId).lean();
    if (!talent) {
      throw new Error('Talent not found');
    }

    console.log("=== Matching Debug ===");
    console.log("Talent Data:", talent);
    console.log("Talent Skills:", talent.skills);
    console.log("Talent Location:", talent.location);
    console.log("Talent Experience:", talent.experience);
    console.log("Talent Expected Salary:", talent.expectedSalary);
    console.log("Talent Employment Type:", talent.employmentType);

    // 2. Ka soo qaado dhammaan jobs-ka database-ka
    const allJobs = await JobPost.find({ 
      status: { $in: ["Open", "Under Review"] } 
    }).populate({
      path: 'employerId',
      populate: {
        path: 'userId',
        select: 'fullName'
      }
    }).lean();

    console.log("All Jobs Found:", allJobs.length);
    console.log("Sample Job Data:", allJobs.length > 0 ? {
      title: allJobs[0].title,
      requiredSkills: allJobs[0].requiredSkills,
      location: allJobs[0].location,
      experience: allJobs[0].experience,
      budget: allJobs[0].budget,
      employmentType: allJobs[0].employmentType
    } : "No jobs found");

    // 3. Match garee talent-ka iyo jobs-ka
    const matchedJobs = [];
    
    allJobs.forEach((job, index) => {
      let matchScore = 0;
      let matchReasons = [];
      
      console.log(`\n--- Processing Job ${index + 1}: ${job.title} ---`);

      // Skills Matching (40% weight)
      if (talent.skills && job.requiredSkills) {
        const matchingSkills = talent.skills.filter(skill => 
          job.requiredSkills.includes(skill)
        );
        const skillsScore = (matchingSkills.length / job.requiredSkills.length) * 40;
        matchScore += skillsScore;
        console.log(`Skills Match: ${matchingSkills.length}/${job.requiredSkills.length} = ${skillsScore.toFixed(1)} points`);
        if (matchingSkills.length > 0) {
          matchReasons.push(`Skills: ${matchingSkills.join(', ')}`);
        }
      } else {
        console.log("Skills matching skipped - missing data");
      }

      // Location Matching (20% weight)
      if (talent.location && job.location && talent.location === job.location) {
        matchScore += 20;
        matchReasons.push('Location match');
        console.log("Location Match: +20 points");
      } else {
        console.log(`Location mismatch: Talent(${talent.location}) vs Job(${job.location})`);
      }

      // Experience Matching (15% weight)
      if (talent.experience && job.experience && talent.experience >= job.experience) {
        matchScore += 15;
        matchReasons.push('Experience match');
        console.log("Experience Match: +15 points");
      } else {
        console.log(`Experience mismatch: Talent(${talent.experience}) vs Job(${job.experience})`);
      }

      // Salary Matching (15% weight)
      if (talent.expectedSalary && job.budget) {
        const salaryMatch = talent.expectedSalary <= job.budget;
        if (salaryMatch) {
          matchScore += 15;
          matchReasons.push('Salary within budget');
          console.log("Salary Match: +15 points");
        } else {
          console.log(`Salary mismatch: Talent(${talent.expectedSalary}) > Job(${job.budget})`);
        }
      } else {
        console.log("Salary matching skipped - missing data");
      }

      // Employment Type Matching (10% weight)
      if (talent.employmentType && job.employmentType && talent.employmentType === job.employmentType) {
        matchScore += 10;
        matchReasons.push('Employment type match');
        console.log("Employment Type Match: +10 points");
      } else {
        console.log(`Employment type mismatch: Talent(${talent.employmentType}) vs Job(${job.employmentType})`);
      }

      console.log(`Total Match Score: ${matchScore.toFixed(1)}/100`);
      
      // Add job to matched list if score >= 50%
      if (matchScore >= 50) {
        matchedJobs.push({
          ...job,
          matchScore: Math.round(matchScore),
          matchReasons
        });
        console.log("✓ Job added to matches");
      } else {
        console.log("✗ Job score too low (< 50)");
      }
    });

    // 4. Sort by match score (highest first)
    matchedJobs.sort((a, b) => b.matchScore - a.matchScore);

    console.log("Matched Jobs:", matchedJobs.length);
    console.log("Match Scores:", matchedJobs.map(job => ({ title: job.title, score: job.matchScore })));
    console.log("=== End Matching Debug ===");

    return matchedJobs;

  } catch (error) {
    console.error("Matching Error:", error);
    throw error;
  }
};

export const getTalentProfile = catchAsync(async (req, res, next) => {
  const talentId = req.user.talentProfile; 
  
  const profile = await Talent.findById(talentId)
    .select('skills experience availability screeningStatus isReadyToWork')
    .lean();

  const stats = await JobPost.aggregate([
    { 
      $match: { 
        'matchedTalents': talentId,
        status: 'Filled' 
      } 
    },
    {
      $group: {
        _id: null,
        totalJobsApplied: { $sum: 1 },
        avgResponseTime: { // Days from application to response
          $avg: {
            $divide: [
              { $subtract: ["$updatedAt", "$createdAt"] },
              1000 * 60 * 60 * 24
            ]
          }
        }
      }
    }
  ]);

  res.status(200).json({
    status: "success",
    data: {
      profile: {
        name: req.user.fullName, // From user collection
        title: `${profile.experience}+ Year ${profile.skills[0]} Developer`,
        skills: profile.skills.slice(0, 5), // Top 5 only
        screeningStatus: profile.screeningStatus,
        isReadyToWork: profile.isReadyToWork
      },
      stats: stats[0] || { totalJobsApplied: 0, avgResponseTime: 0 } // Default if no matches
    }
  });
});

export const updateTalentProfile = catchAsync(async (req, res, next) => {
  const talentId = req.user.talentProfile;
  
  if (!talentId) {
    return next(new AppError("Talent profile not found for the current user", 404));
  }

  const filteredBody = pick(req.body, [
    'skills',
    'availability',
    'isReadyToWork',
  ]);

  if (req.body.screeningStatus) {
    return next(new AppError('Cannot manually update screening status', 400));
  }

  req.body = filteredBody
  req.params.id = talentId;
  factory.updateOne(Talent)(req, res, next);
});

export const getMatchedJobs = catchAsync(async (req, res, next) => {
  const talentId = req.user.talentProfile;

  // Console.log talentId si loo hubiyo in uu sax yahay
  console.log("=== getMatchedJobs Debug ===");
  console.log("talentId:", talentId);
  console.log("talentId type:", typeof talentId);
  console.log("req.user:", req.user);

  // Hubi in talentId uu jiro
  if (!talentId) {
    console.log("ERROR: talentId is missing/null/undefined");
    return next(new AppError("Talent profile not found", 404));
  }

  // Hubi in talentId uu yahay ObjectId sax ah
  if (!mongoose.Types.ObjectId.isValid(talentId)) {
    console.log("ERROR: talentId is not a valid ObjectId:", talentId);
    return next(new AppError("Invalid talent profile ID", 400));
  }

  try {
    // Isticmaal matching logic function-ka
    const matchedJobs = await matchTalentToJobs(talentId);

    // Console.log jobs data si loo aragto waxa database-ku soo celiyo
    console.log("matchedJobs found:", matchedJobs.length);
    console.log("matchedJobs data:", JSON.stringify(matchedJobs, null, 2));
    console.log("=== End Debug ===");

    res.status(200).json({
      status: "success",
      results: matchedJobs.length,
      data: {
        data: matchedJobs,
      },
    });
  } catch (error) {
    console.error("Error in getMatchedJobs:", error);
    return next(new AppError("Error matching jobs: " + error.message, 500));
  }
});