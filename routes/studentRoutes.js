// backend/routes/studentRoutes.js
import express from "express";
import { updateStudentProfile } from "../controllers/studentController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// Student can edit only their own profile
router.put("/profile", protect, authorize("student"), updateStudentProfile);

export default router;