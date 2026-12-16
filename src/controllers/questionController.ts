import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { Quiz } from "../models/Quiz.js";
import { Question } from "../models/Question.js";

const questionSchema = z.object({
  questionText: z.string().trim().min(3),
  type: z.enum(["multiple-choice", "true-false"]).default("multiple-choice"),
  options: z
    .array(
      z.object({
        text: z.string().trim().min(1),
        isCorrect: z.boolean(),
      })
    )
    .min(2),
  points: z.number().int().min(1).default(1),
});

const recalculateQuizPoints = async (quizId: string): Promise<void> => {
  const questions = await Question.find({ quizId });
  const totalPoints = questions.reduce((sum, q) => sum + q.points, 0);
  await Quiz.findByIdAndUpdate(quizId, { totalPoints });
};

export const addQuestion = async (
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

    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      res.status(404).json({ success: false, message: "Quiz not found" });
      return;
    }

    const parsed = questionSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const question = await Question.create({ ...parsed.data, quizId });
    await recalculateQuizPoints(quizId);

    res.status(201).json({ success: true, question });
  } catch (error) {
    next(error);
  }
};

export const getQuizQuestions = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { quizId } = req.params;
    const isAdmin = req.user?.role === "admin";

    // Strip options.isCorrect when fetched by a student
    const projection = isAdmin ? "" : "-options.isCorrect";
    const questions = await Question.find({ quizId }).select(projection);

    res.status(200).json({ success: true, count: questions.length, questions });
  } catch (error) {
    next(error);
  }
};

export const updateQuestion = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const parsed = questionSchema.partial().safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const question = await Question.findByIdAndUpdate(req.params.id, parsed.data, {
      new: true,
      runValidators: true,
    });

    if (!question) {
      res.status(404).json({ success: false, message: "Question not found" });
      return;
    }

    await recalculateQuizPoints(question.quizId.toString());
    res.status(200).json({ success: true, question });
  } catch (error) {
    next(error);
  }
};

export const deleteQuestion = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const question = await Question.findByIdAndDelete(req.params.id);
    if (!question) {
      res.status(404).json({ success: false, message: "Question not found" });
      return;
    }

    await recalculateQuizPoints(question.quizId.toString());
    res.status(200).json({ success: true, message: "Question deleted" });
  } catch (error) {
    next(error);
  }
};