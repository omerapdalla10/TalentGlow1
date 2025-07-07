import { catchAsync } from "../utils/catch-async.js";
import * as factory from "./handlerFactory.js";
import JobPost from "../models/jobpost.js";
import Talent from "../models/talent.js";
import { AppError } from "../utils/app-error.js";
import pick from 'lodash/pick.js';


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
  
  if (!talentId) {
    return next(new AppError("Talent profile not found", 404));
  }

  req.query.matchedTalents = talentId;
  
  if (!req.query.status) {
    req.query.status = { $in: ["Open", "Under Review"] };
  }

  req.query.fields = 'title,budget,location,requiredSkills,createdAt';

  factory.getAll(JobPost)(req, res, next);
});