
import User from "../models/User.js";

// GET STUDENT DASHBOARD
export const getDashboard = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select(
      "name email role profileImage createdAt"
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Dashboard data fetched successfully",

      dashboard: {
        welcomeMessage: `Welcome back, ${user.name}!`,
        student: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          profileImage: user.profileImage
        },
        statistics: {
          totalStudyHours: 0,
          completedLessons: 0,
          pendingTasks: 0,
          completedCourses: 0
        }
      }
    });

  } catch (error) {
    console.error("Dashboard Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch dashboard data"
    });
  }
};
