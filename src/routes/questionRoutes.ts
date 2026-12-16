import { Router } from "express";
import { updateQuestion, deleteQuestion } from "../controllers/questionController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = Router();

router.patch("/:id", protect, authorizeRoles("admin"), updateQuestion);
router.delete("/:id", protect, authorizeRoles("admin"), deleteQuestion);

export default router;