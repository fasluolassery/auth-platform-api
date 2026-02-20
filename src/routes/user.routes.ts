import { Router } from "express";
import { UserController } from "../controllers/user.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();
const userController = new UserController();

router
  .route("/me")
  .get(authMiddleware, userController.getMe)
  .put(authMiddleware, userController.updateMe)
  .delete(authMiddleware, userController.deleteMe);

export default router;
