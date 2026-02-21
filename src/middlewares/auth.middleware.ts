import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { UnauthorizedError } from "../common/errors";
import { prisma } from "../config/db.config";

interface JwtPayload {
  userId: string;
  role: "USER" | "ADMIN";
}

export const authMiddleware = async (req: Request, _res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new UnauthorizedError("Access token missing");
    }

    const token = authHeader.split(" ")[1];
    if (!token) throw new UnauthorizedError("Access token missing");

    const payload = jwt.verify(token, "hello-world-by-fasluolassery") as JwtPayload;
    const { role, userId } = payload;

    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (user?.isBlocked) {
      throw new UnauthorizedError("Account is blocked");
    }

    req.user = {
      userId,
      role,
    };

    next();
  } catch (err) {
    next(err);
  }
};
