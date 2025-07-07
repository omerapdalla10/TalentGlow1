import User from "../models/user.js";
import JobPost from "../models/jobpost.js";
import Talent from "../models/talent.js";
import Employer from "../models/employer.js";
import { AppError } from "../utils/app-error.js";
import { catchAsync } from "../utils/catch-async.js";

// GET /admin/stats
export const getPlatformStats = catchAsync(async (req, res, next) => {
  const usersCount = await User.countDocuments();
  const jobsCount = await JobPost.countDocuments();

  res.status(200).json({
    status: "success",
    data: {
      users: usersCount,
      jobs: jobsCount
    },
  });
});

// GET /admin/flagged
export const getFlaggedContent = catchAsync(async (req, res, next) => {
  const flaggedUsers = await User.find({ flagged: true });
  const flaggedJobs = await JobPost.find({ flagged: true });

  res.status(200).json({
    status: "success",
    data: {
      flaggedUsers,
      flaggedJobs,
    },
  });
});

// PATCH /admin/override/:id
export const overrideResource = catchAsync(async (req, res, next) => {
  // Superadmin can update any resource: User, JobPost, Talent, Employer
  // You must specify the model and data in the request body
  const { model, data } = req.body;
  const { id } = req.params;

  let Model;
  switch (model) {
    case "user":
      Model = User;
      break;
    case "job":
      Model = JobPost;
      break;
    case "talent":
      Model = Talent;
      break;
    case "employer":
      Model = Employer;
      break;
    default:
      return next(new AppError("Invalid model type", 400));
  }

  const doc = await Model.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  if (!doc) {
    return next(new AppError("No document found with that ID", 404));
  }

  res.status(200).json({
    status: "success",
    data: doc,
  });
});