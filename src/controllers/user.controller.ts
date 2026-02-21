import type { Request, Response } from "express";
import type { UserService } from "../services/user.service";
import type { UpdateUserInput } from "../validators/user.validator";
import { HTTP_STATUS } from "../common/constants/http-status.constant";

export class UserController {
  constructor(private _userService: UserService) {}

  getMe = async (req: Request, res: Response) => {
    const user = await this._userService.getMe(req.user!.userId);
    res.json({ message: "User fetched", data: user });
  };

  updateMe = async (req: Request, res: Response) => {
    const data = req.body as UpdateUserInput;

    const updatedUser = await this._userService.updateUser(req.user!.userId, data);

    res.status(HTTP_STATUS.OK).json({
      message: "user profile updated successfully",
      data: {
        updatedUser,
      },
    });
  };

  deleteMe = async (req: Request, res: Response) => {
    await this._userService.deleteUser(req.user!.userId);
    res.status(HTTP_STATUS.OK).json({
      message: "User deleted successfully",
    });
  };
}
