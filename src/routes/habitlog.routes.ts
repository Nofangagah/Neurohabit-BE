import { Router } from 'express';
import { createHabitLogController, getHabitLogsByHabitIdController, getHabitLogsByRangeController, deleteHabitLogsByHabitIdController } from '../controller/habitlog.controller.ts';
import { authMiddleware } from '../middleware/authMiddleware.ts';
const router = Router();

router.post("/", authMiddleware, createHabitLogController);
router.get("/habit/:habitId", authMiddleware, getHabitLogsByHabitIdController);
router.post("/habit/:habitId/range", authMiddleware, getHabitLogsByRangeController);
router.delete("/habit/:habitId", authMiddleware, deleteHabitLogsByHabitIdController);

export default router;