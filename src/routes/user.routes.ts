import { Router } from "express";
import { getAllUsersController, getUserByIdController, editUserController, getMeController } from "../controller/user.controller.ts";
import { authMiddleware } from "../middleware/authMiddleware.ts";

const router = Router();

router.get("/", getAllUsersController);
router.get("/me", authMiddleware, getMeController);
router.get("/:id", getUserByIdController);
router.put("/edit", authMiddleware, editUserController);

export default router;