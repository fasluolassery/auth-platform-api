import type { NextFunction, Request, Response } from "express";
import { AuthService } from "../services/auth.service";
import { loginSchema, signupSchema } from "../validators/auth.validator";
import { HTTP_STATUS } from "../common/constants/http-status.constant";

interface RefreshRequest extends Request {
  cookies: {
    refreshToken?: string;
  };
}

export class AuthController {
  private _authService: AuthService;

  constructor() {
    this._authService = new AuthService();
  }

  register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const parsed = signupSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(HTTP_STATUS.BAD_REQUEST).json({
        message: "Validation failed",
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    try {
      const user = await this._authService.register(parsed.data);

      res.status(HTTP_STATUS.CREATED).json({
        message: "User registered successfully",
        data: user,
      });
    } catch (err) {
      next(err);
    }
  };

  login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const parsed = loginSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(HTTP_STATUS.BAD_REQUEST).json({
        message: "Validation failed",
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    try {
      const result = await this._authService.login(parsed.data);
      const { accessToken, refreshToken, user } = result;

      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      res.status(HTTP_STATUS.OK).json({
        message: "Login successful",
        data: {
          accessToken,
          user,
        },
      });
    } catch (err) {
      next(err);
    }
  };

  logout = (_req: Request, res: Response, next: NextFunction): void => {
    try {
      res.clearCookie("refreshToken", {
        httpOnly: true,
        sameSite: "lax",
      });

      res.status(HTTP_STATUS.OK).json({
        message: "Logged out successfully",
      });
    } catch (err) {
      next(err);
    }
  };

  refresh = (req: RefreshRequest, res: Response, next: NextFunction): void => {
    try {
      const refreshToken = req.cookies?.refreshToken;

      const result = this._authService.refreshAccessToken(refreshToken);

      res.status(HTTP_STATUS.OK).json({
        message: "Token refreshed",
        data: result,
      });
    } catch (err) {
      next(err);
    }
  };
}
