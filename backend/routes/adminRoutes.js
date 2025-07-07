import express from "express";
import * as adminController from "../controllers/adminController.js";
import { restrictTo } from "../middleware/index.js";

const router = express.Router();
router.use(restrictTo("admin", "superadmin"));

router.get("/stats",restrictTo("superadmin"), adminController.getPlatformStats);
router.get("/flagged",restrictTo("superadmin"), adminController.getFlaggedContent);

router.patch("/override/:id", restrictTo("superadmin"), adminController.overrideResource);

export default router;