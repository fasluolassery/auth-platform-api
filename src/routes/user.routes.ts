import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import expressAsyncHandler from "express-async-handler";
import { userController } from "../config/container";
import { validate } from "../middlewares/validate.middleware";
import { updateUserSchema } from "../validators/user.validator";

const router = Router();

router
  .route("/me")
  .get(authMiddleware, expressAsyncHandler(userController.getMe))
  .put(authMiddleware, validate(updateUserSchema), expressAsyncHandler(userController.updateMe))
  .delete(authMiddleware, expressAsyncHandler(userController.deleteMe));

export default router;
