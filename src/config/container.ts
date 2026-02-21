// Repositories
import { UserRepository } from "../repositories/user.repository";

// Services
import { AuthService } from "../services/auth.service";
import { UserService } from "../services/user.service";
import { AdminService } from "../services/admin.service";

// Controllers
import { AuthController } from "../controllers/auth.controller";
import { UserController } from "../controllers/user.controller";
import { AdminController } from "../controllers/admin.controller";

// Repositories
const userRepositories = new UserRepository();

// Services
const authService = new AuthService(userRepositories);
const userService = new UserService(userRepositories);
const adminService = new AdminService(userRepositories);

// Controllers
export const authController = new AuthController(authService);
export const userController = new UserController(userService);
export const adminController = new AdminController(adminService);
