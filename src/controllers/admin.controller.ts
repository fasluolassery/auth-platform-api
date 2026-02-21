import { AdminService } from "../services/admin.service";
import type { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../common/constants/http-status.constant";

export class AdminController {
  private _adminService = new AdminService();

  listUsers = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this._adminService.getAllUsers();

      res.status(HTTP_STATUS.OK).json({
        message: "Users fetched successfully",
        data: result,
      });
    } catch (err) {
      next(err);
    }
  };

  getUserDetails = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await this._adminService.getUserById(req.params.id as string);

      res.status(HTTP_STATUS.OK).json({
        message: "User details fetched successfully",
        data: user,
      });
    } catch (err) {
      next(err);
    }
  };

  updateUserStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await this._adminService.updateUserStatus(req.params.id as string);

      res.status(HTTP_STATUS.OK).json({
        message: "User status updated successfully",
        data: user,
      });
    } catch (err) {
      next(err);
    }
  };
}
