import { Router } from "express";
import {
  loginController,
  logOutController,
  profileController,
  refreshController,
  registerController,
} from "../controllers/auth.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { uploadMiddleware } from "../middleware/upload.middleware";
import { validateRequest } from "../middleware/validate.middleware";
import { loginSchema, registerSchema } from "../schema/auth.schema";

const router = Router();

router.post("/register", uploadMiddleware.single("avatar"), validateRequest(registerSchema), registerController);
router.post("/login", validateRequest(loginSchema), loginController);
router.post("/refresh", refreshController);
router.post("/logout", logOutController);
router.get("/profile", authMiddleware, profileController);

export default router;
