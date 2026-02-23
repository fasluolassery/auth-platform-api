import express from "express";
import { env } from "./config/env.config";
import { connectDB } from "./config/db.config";
import { errorHandlerMiddleware } from "./middlewares/error-handler.middleware";
import cookieParser from "cookie-parser";
import cors from "cors";
import authRouter from "./routes/auth.routes";
import userRouter from "./routes/user.routes";
import adminRouter from "./routes/admin.routes";

const app = express();
const allowedOrigins = [
  "http://localhost:3000",
  "http://10.67.63.47:3000",
  "http://10.10.10.70:3000",
  "https://1m2c2xzp-3000.inc1.devtunnels.ms",
];

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);

app.get("/", (_req, res) => res.send("Hello, world"));
app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);
app.use("/api/admin", adminRouter);
app.use((_req, res) => res.status(404).send("Page not found!"));

app.use(errorHandlerMiddleware);

const PORT = env.PORT;
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.warn(`Server started on http://localhost:${PORT}`);
  });
};

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
