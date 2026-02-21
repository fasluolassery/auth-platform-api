import { NotFoundError, UnauthorizedError } from "../common/errors";
import type { UserRepository } from "../repositories/user.repository";
import type { UpdateUserInput } from "../validators/user.validator";

export class UserService {
  constructor(private _userRepository: UserRepository) {}

  async getMe(userId: string) {
    const user = await this._userRepository.findById(userId);
    if (!user) throw new NotFoundError("User not found");

    return user;
  }

  async updateUser(userId: string, data: UpdateUserInput) {
    const user = await this._userRepository.findById(userId);

    if (!user) throw new NotFoundError("User not found");
    if (user.isBlocked) throw new UnauthorizedError("Account is blocked");

    const updatedUser = await this._userRepository.update(userId, data);
    return updatedUser;
  }

  async deleteUser(userId: string) {
    const existingUser = await this._userRepository.findById(userId);

    if (!existingUser) throw new NotFoundError("User not found");
    if (existingUser.isBlocked) throw new UnauthorizedError("Account is blocked");

    await this._userRepository.delete(userId);
  }
}
