import type { Request, Response, NextFunction } from "express";
import { UnauthorizedError } from "../common/errors";

type UserRole = "USER" | "ADMIN";

export function requireRole(roles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const user = req.user;

    if (!user) {
      return next(new UnauthorizedError("User not authenticated"));
    }

    if (!roles.includes(user.role)) {
      return next(new UnauthorizedError("User does not have the required role"));
    }

    next();
  };
}
