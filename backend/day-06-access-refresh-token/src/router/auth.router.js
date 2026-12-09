import { Router } from "express";
import {
  registerController,
  loginController,
  meController,
  refreshController,
} from "../controller/auth.controller.js";

const authRouter = Router();

authRouter.post("/register", registerController);
authRouter.post("/login", loginController);
authRouter.get("/me", meController);
authRouter.get("/refresh", refreshController);

export default authRouter;
