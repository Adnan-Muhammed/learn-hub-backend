// backend/routes/authRoutes.js
import express from "express";
import {
  register,
  login,
  refreshToken,
  logout,
} from "../controllers/authController.js";

const router = express.Router();

// Auth routes
router.post("/register", register); // student/tutor register
router.post("/login", login); // login (admin/tutor/student)
router.post("/refresh", refreshToken);
router.post("/logout", logout);

export default router;