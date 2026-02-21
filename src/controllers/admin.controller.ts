import type { AdminService } from "../services/admin.service";
import type { Request, Response } from "express";
import { HTTP_STATUS } from "../common/constants/http-status.constant";

export class AdminController {
  constructor(private _adminService: AdminService) {}

  listUsers = async (_req: Request, res: Response) => {
    const result = await this._adminService.getAllUsers();

    res.status(HTTP_STATUS.OK).json({
      message: "Users fetched successfully",
      data: result,
    });
  };

  getUserDetails = async (req: Request, res: Response) => {
    const user = await this._adminService.getUserById(req.params.id as string);

    res.status(HTTP_STATUS.OK).json({
      message: "User details fetched successfully",
      data: user,
    });
  };

  updateUserStatus = async (req: Request, res: Response) => {
    const user = await this._adminService.updateUserStatus(req.params.id as string);

    res.status(HTTP_STATUS.OK).json({
      message: "User status updated successfully",
      data: user,
    });
  };
}
