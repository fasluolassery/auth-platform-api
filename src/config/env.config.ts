import { config } from "dotenv";
import { envSchema } from "../validators/env.validator";

config();

const parsedEnv = envSchema.safeParse(process.env);
if (!parsedEnv.success) {
  console.error("Invalid environment variables:");
  console.error(parsedEnv.error.format());
  process.exit(1);
}

export const env = {
  PORT: Number(parsedEnv.data.PORT),
  DATABASE_URL: parsedEnv.data.DATABASE_URL,
  ACCESS_TOKEN_SECRET: parsedEnv.data.ACCESS_TOKEN_SECRET,
  REFRESH_TOKEN_SECRET: parsedEnv.data.REFRESH_TOKEN_SECRET,
};
