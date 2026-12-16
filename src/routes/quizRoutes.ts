import { Router } from "express";
import {
  createQuiz,
  getQuizzes,
  getQuizById,
  updateQuiz,
  togglePublishQuiz,
  deleteQuiz,
} from "../controllers/quizController.js";
import { addQuestion, getQuizQuestions } from "../controllers/questionController.js";
import { startAttempt } from "../controllers/attemptController.js";
import { protect, optionalProtect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = Router();

router.get("/", optionalProtect, getQuizzes);
router.get("/:id", optionalProtect, getQuizById);

router.post("/", protect, authorizeRoles("admin"), createQuiz);
router.patch("/:id", protect, authorizeRoles("admin"), updateQuiz);
router.patch("/:id/publish", protect, authorizeRoles("admin"), togglePublishQuiz);
router.delete("/:id", protect, authorizeRoles("admin"), deleteQuiz);

router.post("/:quizId/questions", protect, authorizeRoles("admin"), addQuestion);
router.get("/:quizId/questions", protect, getQuizQuestions);

router.post("/:quizId/attempts", protect, startAttempt);

export default router;