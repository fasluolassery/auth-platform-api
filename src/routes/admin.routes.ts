import { Router } from "express";
import { AdminController } from "../controllers/admin.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { requireRole } from "../middlewares/require-role.middleware";

const router = Router();
const adminController = new AdminController();

router.get("/users", authMiddleware, requireRole(["ADMIN"]), adminController.listUsers);
router
  .route("/users/:id")
  .get(authMiddleware, requireRole(["ADMIN"]), adminController.getUserDetails)
  .patch(authMiddleware, requireRole(["ADMIN"]), adminController.updateUserStatus);

export default router;
