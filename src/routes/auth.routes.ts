import { Router } from "express";
import expressAsyncHandler from "express-async-handler";
import { validate } from "../middlewares/validate.middleware";
import { loginSchema, signupSchema } from "../validators/auth.validator";
import { authController } from "../config/container";

const router = Router();

router.post("/signup", validate(signupSchema), expressAsyncHandler(authController.register));
router.post("/login", validate(loginSchema), expressAsyncHandler(authController.login));
router.post("/logout", expressAsyncHandler(authController.logout));
router.post("/refresh-token", expressAsyncHandler(authController.refresh));

export default router;
