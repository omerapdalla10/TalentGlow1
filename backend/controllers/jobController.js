  import * as factory from "./handlerFactory.js";
import JobPost from "../models/jobpost.js";
import { AppError } from "../utils/app-error.js";

export const getAllJobs = factory.getAll(JobPost)
export const getJob = factory.getOne(JobPost)
export const createJob = (req, res, next) => {
  if (!req.user.employerProfile) {
    return next(new AppError("You must have an employer profile to create jobs. Please complete your employer registration.", 400));
  }
  req.body.employerId = req.user.employerProfile;
  factory.createOne(JobPost)(req, res, next);
};
export const updateJob = (req, res, next) => {
  console.log('Update job request:', {
    jobId: req.params.id,
    body: req.body,
    user: req.user.id,
    userEmployerProfile: req.user.employerProfile
  });
  factory.updateOne(JobPost)(req, res, next);
};
export const deleteJob = factory.deleteOne(JobPost)