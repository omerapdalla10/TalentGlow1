import express from 'express';
import authRoutes from './authRoutes.js';
import userRoutes from './userRoutes.js';
import employerRoutes from "./employerRoutes.js"
import jobRoutes from "./jobRoutes.js"
import talentRoutes from "./talentRoutes.js"
import { protect } from '../middleware/auth.js';
import adminRoutes from "./adminRoutes.js";

const router = express.Router();

router.use('/auth', authRoutes); 

// Public routes (no authentication required)
router.use("/jobs",jobRoutes)

// Protected routes (authentication required)
router.use(protect)
router.use('/users', userRoutes); 
router.use("/employers",employerRoutes)
router.use("/talents", talentRoutes)
router.use("/admin", adminRoutes);

export default router;