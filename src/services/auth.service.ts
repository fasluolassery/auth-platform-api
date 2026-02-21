import { ConflictError, UnauthorizedError } from "../common/errors";
import type { LoginInput, SignupInput } from "../validators/auth.validator";
import type { UserRepository } from "../repositories/user.repository";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../utils/jwt-tokens.util";
import { comparePassword, hashPassword } from "../utils/bcrypt.util";

export class AuthService {
  constructor(private _userRepository: UserRepository) {}

  async register(data: SignupInput) {
    const { email, password, name } = data;

    const existingUser = await this._userRepository.findByEmail(email);

    if (existingUser) throw new ConflictError("User already exists");
    const hashedPass = await hashPassword(password);

    const user = await this._userRepository.createUser({
      name,
      email,
      password: hashedPass,
    });

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
  }

  async login(data: LoginInput) {
    const { email, password } = data;

    const user = await this._userRepository.findByEmail(email);
    if (!user) throw new UnauthorizedError("Invalid credentials");

    const isPasswordValid = await comparePassword(password, user.password);

    if (!isPasswordValid) throw new UnauthorizedError("Invalid credentials");
    if (user.isBlocked) throw new UnauthorizedError("Account is blocked");

    const { id, role, name } = user;

    const accessToken = generateAccessToken({ id, role });
    const refreshToken = generateRefreshToken({ id, role });

    return {
      accessToken,
      refreshToken,
      user: {
        id,
        name,
        email: user.email,
        role,
      },
    };
  }

  async refreshAccessToken(refreshToken: string | undefined) {
    if (!refreshToken) throw new UnauthorizedError("Refresh token missing");

    const decoded = verifyRefreshToken(refreshToken);
    const { role, id } = decoded;

    const user = await this._userRepository.findById(id);
    if (!user) throw new UnauthorizedError("User no longer exists");
    if (user.isBlocked) throw new UnauthorizedError("Account is blocked");

    const newAccessToken = generateAccessToken({ id, role });
    return { accessToken: newAccessToken };
  }
}
