import mongoose, { Document, Schema } from "mongoose";

export interface ISubmittedAnswer {
  questionId: mongoose.Types.ObjectId;
  selectedAnswer: string;
  isCorrect?: boolean;
  pointsEarned?: number;
}

export interface IQuizAttempt extends Document {
  userId: mongoose.Types.ObjectId;
  quizId: mongoose.Types.ObjectId;
  answers: ISubmittedAnswer[];
  score: number;
  totalPoints: number;
  percentage: number;
  startedAt: Date;
  submittedAt?: Date;
  status: "in-progress" | "completed";
}

const submittedAnswerSchema = new Schema<ISubmittedAnswer>(
  {
    questionId: {
      type: Schema.Types.ObjectId,
      ref: "Question",
      required: true,
    },
    selectedAnswer: {
      type: String,
      required: true,
      trim: true,
    },
    isCorrect: { type: Boolean, default: false },
    pointsEarned: { type: Number, default: 0 },
  },
  { _id: false }
);

const quizAttemptSchema = new Schema<IQuizAttempt>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true,
  },
  quizId: {
    type: Schema.Types.ObjectId,
    ref: "Quiz",
    required: true,
    index: true,
  },
  answers: {
    type: [submittedAnswerSchema],
    default: [],
  },
  score: {
    type: Number,
    default: 0,
  },
  totalPoints: {
    type: Number,
    default: 0,
  },
  percentage: {
    type: Number,
    default: 0,
  },
  startedAt: {
    type: Date,
    default: Date.now,
  },
  submittedAt: {
    type: Date,
  },
  status: {
    type: String,
    enum: ["in-progress", "completed"],
    default: "in-progress",
  },
});

export const QuizAttempt = mongoose.model<IQuizAttempt>("QuizAttempt", quizAttemptSchema);