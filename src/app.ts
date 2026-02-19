import express from "express";

const app = express();

app.get("/", (_req, res) => {
  res.send("Server is running");
});

app.listen(3000, () => {
  console.log("Server started on http://localhost:3000");
});
