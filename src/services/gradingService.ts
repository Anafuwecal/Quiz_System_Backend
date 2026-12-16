import { IQuestion } from "../models/Question.js";
import { ISubmittedAnswer } from "../models/QuizAttempt.js";

export interface RawAnswerInput {
  questionId: string;
  selectedAnswer: string;
}

export interface GradingResult {
  evaluatedAnswers: ISubmittedAnswer[];
  score: number;
  totalPoints: number;
  percentage: number;
  correctCount: number;
  incorrectCount: number;
}

export const evaluateQuizSubmission = (
  questions: IQuestion[],
  submittedAnswers: RawAnswerInput[]
): GradingResult => {
  // Map questions by ID for O(1) lookup and validate ownership
  const questionMap = new Map<string, IQuestion>();
  let totalPoints = 0;

  for (const question of questions) {
    questionMap.set(question._id.toString(), question);
    totalPoints += question.points;
  }

  // Deduplicate answers by questionId in case of duplicate payload entries
  const answerMap = new Map<string, string>();
  for (const ans of submittedAnswers) {
    if (!questionMap.has(ans.questionId)) {
      throw Object.assign(
        new Error(`Question ${ans.questionId} does not belong to this quiz`),
        { statusCode: 400 }
      );
    }
    answerMap.set(ans.questionId, ans.selectedAnswer.trim());
  }

  let score = 0;
  let correctCount = 0;
  const evaluatedAnswers: ISubmittedAnswer[] = [];

  for (const question of questions) {
    const qId = question._id.toString();
    const selectedAnswer = answerMap.get(qId) ?? "";
    const correctOption = question.options.find((opt) => opt.isCorrect);

    const isCorrect =
      Boolean(correctOption) &&
      selectedAnswer.toLowerCase() === correctOption!.text.trim().toLowerCase();

    const pointsEarned = isCorrect ? question.points : 0;
    if (isCorrect) {
      score += pointsEarned;
      correctCount += 1;
    }

    evaluatedAnswers.push({
      questionId: question._id,
      selectedAnswer,
      isCorrect,
      pointsEarned,
    });
  }

  const incorrectCount = questions.length - correctCount;
  const percentage =
    totalPoints > 0 ? Math.round((score / totalPoints) * 10000) / 100 : 0;

  return {
    evaluatedAnswers,
    score,
    totalPoints,
    percentage,
    correctCount,
    incorrectCount,
  };
};