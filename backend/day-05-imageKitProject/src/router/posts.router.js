import express from "express";
import upload from "../config/multer.config.js";
import {
  createPost,
  allPostsController,
} from "../controllers/posts.controller.js";

const postRouter = express.Router();

postRouter.post("/create", upload.single("post"), createPost);

postRouter.get("/allPosts", allPostsController);

export default postRouter;
