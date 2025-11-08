import express from "express";
import * as employerController from "../controllers/employerController.js";
import { employerValidationSchema } from "../validations/employerValidationSchema.js";
import { validate } from "../middleware/index.js";
const router = express.Router();

router
  .route("/profile")
  .get(employerController.getEmployerProfile)
  .post(validate({ body: employerValidationSchema }), employerController.createEmployerProfile)
  .patch(
    validate({ body: employerValidationSchema }),
    employerController.updateEmployerPrefs
  );

router.get("/jobs", employerController.getAllEmployerJobs);
router.get("/match-talents", employerController.getMatchTalents);
router.get("/jobs/:jobId/talents", employerController.getTalentsForJob);
export default router;
