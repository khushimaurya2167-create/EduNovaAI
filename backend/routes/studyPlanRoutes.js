
import express from "express";

import {
  createStudyPlan,
  getStudyPlans,
  updateStudyPlan,
  deleteStudyPlan
} from "../controllers/studyPlanController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Create Study Plan
router.post("/", protect, createStudyPlan);

// Get All Study Plans
router.get("/", protect, getStudyPlans);

// Update Study Plan
router.put("/:id", protect, updateStudyPlan);

// Delete Study Plan
router.delete("/:id", protect, deleteStudyPlan);

export default router;
