import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { User } from "../models/User.js";
import { Quiz } from "../models/Quiz.js";
import { QuizAttempt } from "../models/QuizAttempt.js";

const updateUserRoleSchema = z.object({
  role: z.enum(["admin", "student"]),
});

export const getAdminDashboardStats = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const [
      totalUsers,
      totalStudents,
      totalQuizzes,
      publishedQuizzes,
      totalAttempts,
      scoreAggregation,
      recentAttempts,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "student" }),
      Quiz.countDocuments(),
      Quiz.countDocuments({ isPublished: true }),
      QuizAttempt.countDocuments({ status: "completed" }),
      QuizAttempt.aggregate([
        { $match: { status: "completed" } },
        {
          $group: {
            _id: null,
            averagePercentage: { $avg: "$percentage" },
          },
        },
      ]),
      QuizAttempt.find({ status: "completed" })
        .populate("userId", "name email")
        .populate("quizId", "title")
        .sort({ submittedAt: -1 })
        .limit(5)
        .lean(),
    ]);

    const averageScore =
      scoreAggregation.length > 0
        ? Math.round(scoreAggregation[0].averagePercentage * 100) / 100
        : 0;

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalStudents,
        totalQuizzes,
        publishedQuizzes,
        totalAttempts,
        averageScore,
      },
      recentAttempts,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllUsers = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const users = await User.find().sort({ createdAt: -1 }).lean();
    res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    next(error);
  }
};

export const updateUserRole = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const parsed = updateUserRoleSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: "Role must be either 'admin' or 'student'",
      });
      return;
    }

    if (req.params.id === req.user?.userId) {
      res.status(400).json({
        success: false,
        message: "You cannot change your own role",
      });
      return;
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role: parsed.data.role },
      { new: true }
    );

    if (!user) {
      res.status(404).json({ success: false, message: "User not found" });
      return;
    }

    res.status(200).json({ success: true, user });
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (req.params.id === req.user?.userId) {
      res.status(400).json({
        success: false,
        message: "You cannot delete your own admin account",
      });
      return;
    }

    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      res.status(404).json({ success: false, message: "User not found" });
      return;
    }

    await QuizAttempt.deleteMany({ userId: user._id });

    res.status(200).json({
      success: true,
      message: "User and associated quiz attempts deleted",
    });
  } catch (error) {
    next(error);
  }
};