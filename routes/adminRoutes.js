// backend/routes/adminRoutes.js
import express from "express";
import { addUser, updateUser } from "../controllers/adminController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin can add/update students/tutors
router.post("/add", protect, authorize("admin"), addUser);
router.put("/update/:id", protect, authorize("admin"), updateUser);

export default router;