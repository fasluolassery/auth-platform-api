import jwt from "jsonwebtoken";
import { env } from "../config/env.config";
import { UnauthorizedError } from "../common/errors";

interface TokenPayload {
  id: string;
  role: "ADMIN" | "USER";
}

export const generateAccessToken = (payload: TokenPayload) =>
  jwt.sign(payload, env.ACCESS_TOKEN_SECRET, { expiresIn: "15m" });

export const generateRefreshToken = (payload: TokenPayload) =>
  jwt.sign(payload, env.REFRESH_TOKEN_SECRET, { expiresIn: "7d" });

export const verifyRefreshToken = (token: string) => {
  try {
    return jwt.verify(token, env.REFRESH_TOKEN_SECRET) as TokenPayload;
  } catch {
    throw new UnauthorizedError("Invalid or expired Refresh-token");
  }
};

export const verifyAccessToken = (token: string): TokenPayload => {
  try {
    return jwt.verify(token, env.ACCESS_TOKEN_SECRET) as TokenPayload;
  } catch {
    throw new UnauthorizedError("Invalid or expired Access-token");
  }
};
