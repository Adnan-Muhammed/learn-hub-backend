// backend/routes/tutorRoutes.js
import express from "express";
import { updateTutorProfile } from "../controllers/tutorController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// Tutor can edit only their own profile
router.put("/profile", protect, authorize("tutor"), updateTutorProfile);

export default router;