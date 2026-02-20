import { NotFoundError } from "../common/errors";
import { prisma } from "../config/db.config";
import type { UpdateUserInput } from "../validators/user.validator";

export class UserService {
  async getMe(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true, role: true },
    });

    if (!user) throw new NotFoundError("User not found");
    return user;
  }

  async updateUser(userId: string, data: UpdateUserInput) {
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data,
      select: { id: true, email: true, name: true, createdAt: true },
    });

    return updatedUser;
  }

  async deleteUser(userId: string) {
    const existingUser = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!existingUser) throw new NotFoundError("User not found");

    await prisma.user.delete({
      where: { id: userId },
    });
  }
}
