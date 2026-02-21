import type { Request, Response } from "express";
import type { AuthService } from "../services/auth.service";
import type { LoginInput, SignupInput } from "../validators/auth.validator";
import { HTTP_STATUS } from "../common/constants/http-status.constant";
import { refreshTokenCookieOptions } from "../config/cookie.config";

export class AuthController {
  constructor(private _authService: AuthService) {}

  register = async (req: Request, res: Response): Promise<void> => {
    const data = req.body as SignupInput;
    const user = await this._authService.register(data);

    res.status(HTTP_STATUS.CREATED).json({
      message: "User registered successfully",
      data: user,
    });
  };

  login = async (req: Request, res: Response): Promise<void> => {
    const data = req.body as LoginInput;

    const result = await this._authService.login(data);
    const { accessToken, refreshToken, user } = result;

    res.cookie("refreshToken", refreshToken, refreshTokenCookieOptions);

    res.status(HTTP_STATUS.OK).json({
      message: "Login successful",
      data: {
        accessToken,
        user,
      },
    });
  };

  logout = (_req: Request, res: Response): void => {
    res.clearCookie("refreshToken", refreshTokenCookieOptions);

    res.status(HTTP_STATUS.OK).json({
      message: "Logged out successfully",
    });
  };

  refresh = async (req: Request, res: Response): Promise<void> => {
    const refreshToken = req.cookies.refreshToken as string;

    const result = await this._authService.refreshAccessToken(refreshToken);

    res.status(HTTP_STATUS.OK).json({
      message: "Token refreshed",
      data: result,
    });
  };
}
