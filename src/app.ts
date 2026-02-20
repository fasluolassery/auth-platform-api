import express from "express";
import { config } from "dotenv";
import { connectDB } from "./config/db";

config();
const app = express();

const startServer = async () => {
  await connectDB();

  app.listen(3000, () => {
    console.log("Server started on http://localhost:3000");
  });
};

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
