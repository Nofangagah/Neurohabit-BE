import { Router } from 'express';
import { createHabitController, 
    getHabitbyIdController, 
    getHabitsbyUserIdController,
     editHabitController,
      deleteHabitController
     } from '../controller/habit.controller.ts';
import { authMiddleware } from '../middleware/authMiddleware.ts';

const router = Router();

router.post("/", authMiddleware, createHabitController);
router.get("/", authMiddleware, getHabitsbyUserIdController);
router.get("/:id", authMiddleware, getHabitbyIdController);
router.put("/:id", authMiddleware, editHabitController);
router.delete("/:id", authMiddleware, deleteHabitController);

export default router;