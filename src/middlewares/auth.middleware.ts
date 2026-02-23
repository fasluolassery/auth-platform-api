import type { Request, Response, NextFunction } from "express";
import { UnauthorizedError } from "../common/errors";
import { prisma } from "../config/db.config";
import { verifyAccessToken } from "../utils/jwt-tokens.util";

export const authMiddleware = async (req: Request, _res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new UnauthorizedError("Access token missing");
    }

    const token = authHeader.split(" ")[1];
    if (!token) throw new UnauthorizedError("Access token missing");

    const payload = verifyAccessToken(token);
    const { role, id } = payload;

    const user = await prisma.user.findUnique({
      where: { id },
    });

    if (user?.isBlocked) {
      throw new UnauthorizedError("Account is blocked");
    }

    req.user = {
      userId: id,
      role,
    };

    next();
  } catch (err) {
    next(err);
  }
};
