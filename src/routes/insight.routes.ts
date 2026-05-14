import { Router } from "express";
import { getInsightController, getInsightHistoryController, getLatestInsightController } from "../controller/insight.controller.ts";
import { authMiddleware } from "../middleware/authMiddleware.ts";

const router = Router();
router.post("/generate", authMiddleware, getInsightController);
router.get("/latest", authMiddleware, getLatestInsightController);
router.get("/history", authMiddleware, getInsightHistoryController);

export default router;