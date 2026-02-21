import { NotFoundError, UnauthorizedError } from "../common/errors";
import { prisma } from "../config/db.config";

export class AdminService {
  async getAllUsers() {
    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where: { role: "USER" },
        orderBy: { createdAt: "desc" },
        select: { id: true, name: true, email: true, role: true, createdAt: true, isBlocked: true },
      }),
      prisma.user.count({ where: { role: "USER" } }),
    ]);

    return { users, total };
  }

  async getUserById(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        isBlocked: true,
      },
    });

    if (!user) throw new NotFoundError("User not found");

    return user;
  }

  async updateUserStatus(userId: string) {
    const existingUser = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!existingUser) {
      throw new NotFoundError("User not found");
    }

    if (existingUser.role === "ADMIN") {
      throw new UnauthorizedError("Cannot block another admin");
    }

    const isBlocked = !existingUser.isBlocked;

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { isBlocked },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isBlocked: true,
        createdAt: true,
      },
    });

    return updatedUser;
  }
}
