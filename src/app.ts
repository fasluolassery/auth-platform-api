import express from "express";
import { env } from "./config/env.config";
import { connectDB } from "./config/db.config";
import { errorHandlerMiddleware } from "./middlewares/error-handler.middleware";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes";
import userRouter from "./routes/user.routes";
import adminRouter from "./routes/admin.routes";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/", (_req, res) => res.send("Hello, world"));
app.use("/auth", authRouter);
app.use("/users", userRouter);
app.use("/admin", adminRouter);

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
