import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { Quiz } from "../models/Quiz.js";
import { Question } from "../models/Question.js";
import { QuizAttempt } from "../models/QuizAttempt.js";
import { evaluateQuizSubmission } from "../services/gradingService.js";

const submitAttemptSchema = z.object({
  answers: z.array(
    z.object({
      questionId: z.string().min(1),
      selectedAnswer: z.string(),
    })
  ),
});

export const startAttempt = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { quizId } = req.params;

    if (typeof quizId !== "string") {
      res.status(400).json({ success: false, message: "Invalid quiz ID" });
      return;
    }

    const userId = req.user!.userId;

    const quiz = await Quiz.findById(quizId);
    if (!quiz || !quiz.isPublished) {
      res.status(404).json({
        success: false,
        message: "Published quiz not found",
      });
      return;
    }

    // Fetch questions WITHOUT isCorrect so students cannot inspect answers in DevTools
    const questions = await Question.find({ quizId }).select("-options.isCorrect");
    if (questions.length === 0) {
      res.status(400).json({
        success: false,
        message: "This quiz has no questions yet",
      });
      return;
    }

    // Reuse an existing in-progress attempt if the student refreshed the page
    let attempt = await QuizAttempt.findOne({
      userId,
      quizId,
      status: "in-progress",
    });

    if (!attempt) {
      attempt = await QuizAttempt.create({
        userId,
        quizId,
        totalPoints: quiz.totalPoints,
        startedAt: new Date(),
        status: "in-progress",
      });
    }

    res.status(201).json({
      success: true,
      attempt: {
        id: attempt._id,
        quizId: quiz._id,
        quizTitle: quiz.title,
        duration: quiz.duration,
        startedAt: attempt.startedAt,
        status: attempt.status,
      },
      questions,
    });
  } catch (error) {
    next(error);
  }
};

export const submitAttempt = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { attemptId } = req.params;
    const userId = req.user!.userId;

    const parsed = submitAttemptSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: "Invalid submission format",
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const attempt = await QuizAttempt.findById(attemptId);
    if (!attempt) {
      res.status(404).json({ success: false, message: "Attempt not found" });
      return;
    }

    // Verify ownership
    if (attempt.userId.toString() !== userId) {
      res.status(403).json({
        success: false,
        message: "Forbidden: You cannot submit another user's attempt",
      });
      return;
    }

    // Prevent double submission
    if (attempt.status === "completed") {
      res.status(400).json({
        success: false,
        message: "This quiz attempt has already been submitted",
      });
      return;
    }

    const questions = await Question.find({ quizId: attempt.quizId });

    // Grade answers on the backend
    const grading = evaluateQuizSubmission(questions, parsed.data.answers);

    attempt.answers = grading.evaluatedAnswers;
    attempt.score = grading.score;
    attempt.totalPoints = grading.totalPoints;
    attempt.percentage = grading.percentage;
    attempt.submittedAt = new Date();
    attempt.status = "completed";

    await attempt.save();

    res.status(200).json({
      success: true,
      message: "Quiz submitted and graded successfully",
      result: {
        attemptId: attempt._id,
        quizId: attempt.quizId,
        score: attempt.score,
        totalPoints: attempt.totalPoints,
        percentage: attempt.percentage,
        correctAnswers: grading.correctCount,
        incorrectAnswers: grading.incorrectCount,
        status: attempt.status,
        submittedAt: attempt.submittedAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getAttemptById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const attempt = await QuizAttempt.findById(req.params.attemptId)
      .populate("quizId", "title description duration")
      .populate("userId", "name email")
      .lean();

    if (!attempt) {
      res.status(404).json({ success: false, message: "Attempt not found" });
      return;
    }

    const ownerId =
      typeof attempt.userId === "object" && "_id" in attempt.userId
        ? attempt.userId._id.toString()
        : String(attempt.userId);

    if (ownerId !== req.user!.userId && req.user!.role !== "admin") {
      res.status(403).json({
        success: false,
        message: "Forbidden: Not authorized to view this result",
      });
      return;
    }

    // If completed, include questions with correct answers so the student can review mistakes
    const quizId =
      typeof attempt.quizId === "object" && "_id" in attempt.quizId
        ? attempt.quizId._id
        : attempt.quizId;
    const reviewQuestions =
      attempt.status === "completed"
        ? await Question.find({ quizId }).lean()
        : [];

    res.status(200).json({
      success: true,
      attempt,
      questions: reviewQuestions,
    });
  } catch (error) {
    next(error);
  }
};

export const getUserAttempts = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const attempts = await QuizAttempt.find({ userId: req.user!.userId })
      .populate("quizId", "title description duration")
      .sort({ submittedAt: -1, startedAt: -1 });

    res.status(200).json({
      success: true,
      count: attempts.length,
      attempts,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllResults = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const filter: Record<string, unknown> = { status: "completed" };
    if (req.query.quizId) {
      filter.quizId = req.query.quizId;
    }

    const results = await QuizAttempt.find(filter)
      .populate("userId", "name email")
      .populate("quizId", "title totalPoints")
      .sort({ submittedAt: -1 });

    res.status(200).json({
      success: true,
      count: results.length,
      results,
    });
  } catch (error) {
    next(error);
  }
};