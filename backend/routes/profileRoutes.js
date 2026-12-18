
import express from "express";

import {
  getProfile,
  updateProfile
} from "../controllers/profileController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Get Student Profile
router.get("/me", protect, getProfile);

// Update Student Profile
router.put("/update", protect, updateProfile);

export default router;
