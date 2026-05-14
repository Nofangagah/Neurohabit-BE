import { Router } from "express";
import { createUserController, loginUserController, logoutUserController, refreshTokenController } from "../controller/auth.controller.ts";

const router = Router();
router.post("/register", createUserController);
router.post("/login", loginUserController);
router.post("/logout", logoutUserController);
router.post("/refresh-token", refreshTokenController);

export default router;