import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { Quiz } from "../models/Quiz.js";
import { Question } from "../models/Question.js";

const quizSchema = z.object({
  title: z.string().trim().min(3),
  description: z.string().trim().min(5),
  duration: z.number().int().min(1),
  isPublished: z.boolean().optional(),
});

export const createQuiz = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const parsed = quizSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const quiz = await Quiz.create({
      ...parsed.data,
      createdBy: req.user!.userId,
    });

    res.status(201).json({ success: true, quiz });
  } catch (error) {
    next(error);
  }
};

// Students get only published 
export const getQuizzes = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const isAdminRequest = req.user?.role === "admin" && req.query.all === "true";
    const filter = isAdminRequest ? {} : { isPublished: true };

    const quizzes = await Quiz.find(filter)
      .populate("createdBy", "name")
      .sort({ createdAt: -1 })
      .lean();

    // Attach question count to each quiz for the listing page
    const quizzesWithCounts = await Promise.all(
      quizzes.map(async (quiz) => {
        const questionCount = await Question.countDocuments({ quizId: quiz._id });
        return { ...quiz, questionCount };
      })
    );

    res.status(200).json({
      success: true,
      count: quizzesWithCounts.length,
      quizzes: quizzesWithCounts,
    });
  } catch (error) {
    next(error);
  }
};

export const getQuizById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const quiz = await Quiz.findById(req.params.id).populate("createdBy", "name").lean();
    if (!quiz) {
      res.status(404).json({ success: false, message: "Quiz not found" });
      return;
    }

    if (!quiz.isPublished && req.user?.role !== "admin") {
      res.status(403).json({ success: false, message: "This quiz is not published" });
      return;
    }

    const questionCount = await Question.countDocuments({ quizId: quiz._id });
    res.status(200).json({ success: true, quiz: { ...quiz, questionCount } });
  } catch (error) {
    next(error);
  }
};

export const updateQuiz = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const parsed = quizSchema.partial().safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const quiz = await Quiz.findByIdAndUpdate(req.params.id, parsed.data, {
      new: true,
      runValidators: true,
    });

    if (!quiz) {
      res.status(404).json({ success: false, message: "Quiz not found" });
      return;
    }

    res.status(200).json({ success: true, quiz });
  } catch (error) {
    next(error);
  }
};

export const togglePublishQuiz = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) {
      res.status(404).json({ success: false, message: "Quiz not found" });
      return;
    }

    if (!quiz.isPublished) {
      const questionCount = await Question.countDocuments({ quizId: quiz._id });
      if (questionCount === 0) {
        res.status(400).json({
          success: false,
          message: "Cannot publish a quiz with zero questions",
        });
        return;
      }
    }

    quiz.isPublished = !quiz.isPublished;
    await quiz.save();

    res.status(200).json({ success: true, quiz });
  } catch (error) {
    next(error);
  }
};

export const deleteQuiz = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const quiz = await Quiz.findByIdAndDelete(req.params.id);
    if (!quiz) {
      res.status(404).json({ success: false, message: "Quiz not found" });
      return;
    }

    await Question.deleteMany({ quizId: quiz._id });
    res.status(200).json({ success: true, message: "Quiz and its questions deleted" });
  } catch (error) {
    next(error);
  }
};