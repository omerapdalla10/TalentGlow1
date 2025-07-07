import express from "express";
import * as talentController from "../controllers/talentController.js";
import { validate } from "../middleware/index.js";
import { updateTalentValidationSchema } from "../validations/talentValidationSchema.js";

const router = express.Router();

router.get("/me", talentController.getTalentProfile);

router.patch(
  "/me",
  validate({ body: updateTalentValidationSchema }),
  talentController.updateTalentProfile
);

router.get("/matched-jobs", talentController.getMatchedJobs);

export default router;