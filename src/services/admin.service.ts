import { NotFoundError, UnauthorizedError } from "../common/errors";
import type { UserRepository } from "../repositories/user.repository";

export class AdminService {
  constructor(private _userRepository: UserRepository) {}

  async getAllUsers() {
    return await this._userRepository.findAllByRole();
  }

  async getUserById(userId: string) {
    const user = await this._userRepository.findById(userId);
    if (!user) throw new NotFoundError("User not found");

    return user;
  }

  async updateUserStatus(userId: string) {
    const existingUser = await this._userRepository.findById(userId);

    if (!existingUser) throw new NotFoundError("User not found");
    if (existingUser.role === "ADMIN") throw new UnauthorizedError("Cannot block another admin");

    const isBlocked = !existingUser.isBlocked;
    const updatedUser = await this._userRepository.update(userId, { isBlocked });

    return updatedUser;
  }
}
