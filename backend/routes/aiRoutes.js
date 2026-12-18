
import express from "express";
import protect from "../middleware/authMiddleware.js";
import { chatWithGemini } from "../controllers/aiController.js";

const router = express.Router();

// Secure Gemini AI Chat API
router.post("/chat", protect, chatWithGemini);

export default router;
