
import StudyPlan from "../models/StudyPlan.js";

// CREATE STUDY PLAN
export const createStudyPlan = async (req, res) => {
  try {
    const {
      title,
      subject,
      description,
      startDate,
      targetDate,
      dailyStudyHours
    } = req.body;

    if (
      !title ||
      !subject ||
      !startDate ||
      !targetDate ||
      dailyStudyHours === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields"
      });
    }

    const start = new Date(startDate);
    const target = new Date(targetDate);
    const hours = Number(dailyStudyHours);

    if (
      Number.isNaN(start.getTime()) ||
      Number.isNaN(target.getTime()) ||
      target < start
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid study dates"
      });
    }

    if (!Number.isFinite(hours) || hours < 0.5 || hours > 24) {
      return res.status(400).json({
        success: false,
        message: "Daily study hours must be between 0.5 and 24"
      });
    }

    const studyPlan = await StudyPlan.create({
      student: req.userId,
      title,
      subject,
      description,
      startDate: start,
      targetDate: target,
      dailyStudyHours: hours
    });

    return res.status(201).json({
      success: true,
      message: "Study plan created successfully",
      studyPlan
    });

  } catch (error) {
    console.error("Create Study Plan Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to create study plan"
    });
  }
};

// GET ALL STUDY PLANS
export const getStudyPlans = async (req, res) => {
  try {
    const studyPlans = await StudyPlan.find({
      student: req.userId
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Study plans fetched successfully",
      totalPlans: studyPlans.length,
      studyPlans
    });

  } catch (error) {
    console.error("Get Study Plans Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch study plans"
    });
  }
};

// UPDATE STUDY PLAN
export const updateStudyPlan = async (req, res) => {
  try {
    const allowedFields = [
      "title",
      "subject",
      "description",
      "startDate",
      "targetDate",
      "dailyStudyHours",
      "status"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided"
      });
    }

    if (updates.startDate || updates.targetDate) {
      const existing = await StudyPlan.findOne({
        _id: req.params.id,
        student: req.userId
      });

      if (!existing) {
        return res.status(404).json({
          success: false,
          message: "Study plan not found"
        });
      }

      const start = new Date(updates.startDate || existing.startDate);
      const target = new Date(updates.targetDate || existing.targetDate);

      if (
        Number.isNaN(start.getTime()) ||
        Number.isNaN(target.getTime()) ||
        target < start
      ) {
        return res.status(400).json({
          success: false,
          message: "Please provide valid study dates"
        });
      }
    }

    if (updates.dailyStudyHours !== undefined) {
      updates.dailyStudyHours = Number(updates.dailyStudyHours);

      if (
        !Number.isFinite(updates.dailyStudyHours) ||
        updates.dailyStudyHours < 0.5 ||
        updates.dailyStudyHours > 24
      ) {
        return res.status(400).json({
          success: false,
          message: "Daily study hours must be between 0.5 and 24"
        });
      }
    }

    const studyPlan = await StudyPlan.findOneAndUpdate(
      {
        _id: req.params.id,
        student: req.userId
      },
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!studyPlan) {
      return res.status(404).json({
        success: false,
        message: "Study plan not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Study plan updated successfully",
      studyPlan
    });

  } catch (error) {
    console.error("Update Study Plan Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to update study plan"
    });
  }
};

// DELETE STUDY PLAN
export const deleteStudyPlan = async (req, res) => {
  try {
    const studyPlan = await StudyPlan.findOneAndDelete({
      _id: req.params.id,
      student: req.userId
    });

    if (!studyPlan) {
      return res.status(404).json({
        success: false,
        message: "Study plan not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Study plan deleted successfully"
    });

  } catch (error) {
    console.error("Delete Study Plan Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to delete study plan"
    });
  }
};
