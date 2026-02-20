import type { Request, Response, NextFunction } from "express";
import { UserService } from "../services/user.service";
import { updateUserSchema } from "../validators/user.validator";
import { HTTP_STATUS } from "../common/constants/http-status.constant";

export class UserController {
  private _userService = new UserService();
  getMe = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await this._userService.getMe(req.user!.userId);
      res.json({ message: "User fetched", data: user });
    } catch (err) {
      next(err);
    }
  };

  updateMe = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = updateUserSchema.safeParse(req.body);

      if (!parsed.success) {
        res.status(HTTP_STATUS.BAD_REQUEST).json({
          message: "Validation failed",
          errors: parsed.error.flatten().fieldErrors,
        });
        return;
      }

      const updatedUser = await this._userService.updateUser(req.user!.userId, parsed.data);

      res.status(HTTP_STATUS.OK).json({
        message: "user profile updated successfully",
        data: {
          updatedUser,
        },
      });
    } catch (err) {
      next(err);
    }
  };

  deleteMe = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this._userService.deleteUser(req.user!.userId);
      res.status(HTTP_STATUS.OK).json({
        message: "User deleted successfully",
      });
    } catch (err) {
      next(err);
    }
  };
}
