import { ConflictError, UnauthorizedError } from "../common/errors";
import { prisma } from "../config/db.config";
import type { LoginInput, SignupInput } from "../validators/auth.validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export class AuthService {
  async register(data: SignupInput) {
    const { email, password, name } = data;

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) throw new ConflictError("User already exists");
    const hashedPass = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPass,
      },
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

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) throw new UnauthorizedError("Invalid credentials");

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) throw new UnauthorizedError("Invalid credentials");
    if (user.isBlocked) throw new UnauthorizedError("Account is blocked");

    const { id, role, name } = user;

    const accessToken = jwt.sign({ userId: id, role }, "hello-world-by-fasluolassery", {
      expiresIn: "30s",
    });

    const refreshToken = jwt.sign({ userId: id, role }, "hello-world-2-by-fasluolassery", {
      expiresIn: "30m",
    });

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

  refreshAccessToken(refreshToken: string | undefined) {
    if (!refreshToken) throw new UnauthorizedError("Refresh token missing");

    let decoded;

    try {
      decoded = jwt.verify(refreshToken, "hello-world-2-by-fasluolassery") as {
        userId: string;
        role: string;
      };
    } catch {
      throw new UnauthorizedError("Invalid refresh token");
    }

    const { role, userId } = decoded;

    const newAccessToken = jwt.sign(
      {
        userId,
        role,
      },
      "hello-world-by-fasluolassery",
      {
        expiresIn: "30s",
      },
    );

    return { accessToken: newAccessToken };
  }
}
