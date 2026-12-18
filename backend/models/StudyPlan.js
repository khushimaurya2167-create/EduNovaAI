
import mongoose from "mongoose";

const studyPlanSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    title: {
      type: String,
      required: true,
      trim: true
    },

    subject: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      default: ""
    },

    startDate: {
      type: Date,
      required: true
    },

    targetDate: {
      type: Date,
      required: true
    },

    dailyStudyHours: {
      type: Number,
      required: true,
      min: 0.5,
      max: 24
    },

    status: {
      type: String,
      enum: ["active", "completed", "paused"],
      default: "active"
    }
  },
  {
    timestamps: true
  }
);

const StudyPlan = mongoose.model("StudyPlan", studyPlanSchema);

export default StudyPlan;
