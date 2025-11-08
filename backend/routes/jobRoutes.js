import express from "express";
import * as jobController from "../controllers/jobController.js";
import { validate,restrictToinstanceOwnerOrAdmin, protect } from "../middleware/index.js";
import { createjobPostValidationSchema,updatejobPostValidationSchema } from "../validations/jobPostValidationSchema.js";
import JobPost from "../models/jobpost.js";

const router = express.Router();

// Public routes (no authentication required)
router
  .route("/")
  .get(jobController.getAllJobs);

router
  .route("/:id")
  .get(jobController.getJob);

// Protected routes (authentication required)
router.use(protect); // Apply protection to all routes below this

router
  .route("/")
  .post(validate({ body: createjobPostValidationSchema }), jobController.createJob);

router
  .route("/:id")
  .patch(
    restrictToinstanceOwnerOrAdmin(JobPost,"employerId"),
    validate({body:updatejobPostValidationSchema}),
    jobController.updateJob
  )
  .delete(
    restrictToinstanceOwnerOrAdmin(JobPost,"employerId"),
    jobController.deleteJob
  );

export default router;
