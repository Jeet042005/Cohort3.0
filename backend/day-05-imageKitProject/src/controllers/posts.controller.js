import imagekit from "../services/imagekit.service.js";
import postModel from "../models/post.model.js";

const createPost = async (req, res) => {
  const { caption } = req.body;
  const file = req.file;

  if (!caption || !file) {
    res.status(400).json({
      success: false,
      message: "Caption and file are required.",
    });
  }

  const post = await imagekit.upload({
    file: file.buffer,
    fileName: file.originalname,
  });

  const data = await postModel.create({
    caption,
    fileUrl: post.url,
  });

  res.status(200).json({
    success: true,
    message: "Post created successfully",
    data,
  });
};

const allPostsController = async (req, res) => {
  try {
    const posts = await postModel.find();

    res.status(200).json({
      success: true,
      message: "All posts fetched successfully",
      data: posts,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Internal sever error",
      error: err.message,
    });
  }
};

export { createPost, allPostsController };
