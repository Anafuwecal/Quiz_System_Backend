import { Router } from "express";
import {
  submitAttempt,
  getAttemptById,
  getUserAttempts,
} from "../controllers/attemptController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/attempts/:attemptId/submit", protect, submitAttempt);
router.get("/attempts/:attemptId", protect, getAttemptById);
router.get("/users/me/attempts", protect, getUserAttempts);

export default router;