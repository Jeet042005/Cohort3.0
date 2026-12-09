import express from "express";
import postRouter from "./router/posts.router.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to the ImageKit Project API or Practice.");
});

app.use("/api/posts", postRouter);

export default app;
