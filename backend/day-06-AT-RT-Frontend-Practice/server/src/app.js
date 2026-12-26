import express from "express";
import authRouter from "./router/auth.router.js";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("API is running successfully");
});

app.use("/api/auth", authRouter);

export default app;
