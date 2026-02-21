import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import { requireRole } from "../middlewares/require-role.middleware";
import expressAsyncHandler from "express-async-handler";
import { adminController } from "../config/container";

const router = Router();

router.get(
  "/users",
  authMiddleware,
  requireRole(["ADMIN"]),
  expressAsyncHandler(adminController.listUsers),
);

router
  .route("/users/:id")
  .get(authMiddleware, requireRole(["ADMIN"]), expressAsyncHandler(adminController.getUserDetails))
  .patch(
    authMiddleware,
    requireRole(["ADMIN"]),
    expressAsyncHandler(adminController.updateUserStatus),
  );

export default router;
