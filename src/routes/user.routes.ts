import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import expressAsyncHandler from "express-async-handler";
import { userController } from "../config/container";

const router = Router();

router
  .route("/me")
  .get(authMiddleware, expressAsyncHandler(userController.getMe))
  .put(authMiddleware, expressAsyncHandler(userController.updateMe))
  .delete(authMiddleware, expressAsyncHandler(userController.deleteMe));

export default router;
