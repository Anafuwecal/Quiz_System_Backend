import mongoose, { Document, Schema } from "mongoose";

export interface IOption {
  _id?: mongoose.Types.ObjectId;
  text: string;
  isCorrect: boolean;
}

export interface IQuestion extends Document {
  quizId: mongoose.Types.ObjectId;
  questionText: string;
  type: "multiple-choice" | "true-false";
  options: IOption[];
  points: number;
  createdAt: Date;
  updatedAt: Date;
}

const optionSchema = new Schema<IOption>({
  text: { type: String, required: true, trim: true },
  isCorrect: { type: Boolean, required: true, default: false },
});

const questionSchema = new Schema<IQuestion>(
  {
    quizId: {
      type: Schema.Types.ObjectId,
      ref: "Quiz",
      required: true,
      index: true,
    },
    questionText: {
      type: String,
      required: [true, "Question text is required"],
      trim: true,
    },
    type: {
      type: String,
      enum: ["multiple-choice", "true-false"],
      default: "multiple-choice",
    },
    options: {
      type: [optionSchema],
      validate: {
        validator: (opts: IOption[]) =>
          opts.length >= 2 && opts.filter((o) => o.isCorrect).length === 1,
        message: "A question must have at least 2 options and exactly 1 correct answer",
      },
    },
    points: {
      type: Number,
      required: true,
      min: [1, "Points must be at least 1"],
      default: 1,
    },
  },
  { timestamps: true }
);

export const Question = mongoose.model<IQuestion>("Question", questionSchema);