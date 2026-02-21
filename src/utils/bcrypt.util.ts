import bcrypt from "bcrypt";

export const hashPassword = (plainPassword: string) => bcrypt.hash(plainPassword, 12);

export const comparePassword = (plainPassword: string, hashedPassword: string) =>
  bcrypt.compare(plainPassword, hashedPassword);
