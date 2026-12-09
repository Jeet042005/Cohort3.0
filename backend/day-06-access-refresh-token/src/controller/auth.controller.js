import userModel from "../models/auth.model.js";
import bcrypt from "bcrypt";
import cookieOption, {
  generateToken,
  verifyAccessToken,
  verifyRefreshToken,
} from "../utils/auth.utils.js";

const registerController = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    res.status(400).json({
      success: false,
      message: "Creadentials are not correct or empty.",
    });
  }

  const user = await userModel.create({
    name,
    email,
    passwordHash: await bcrypt.hash(password, 10),
  });

  res.status(201).json({
    success: true,
    message: "User Registered Successfully.",
  });
};

const loginController = async (req, res) => {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email });

  if (!user) {
    res.status(404).json({
      success: false,
      message: "User Not Found.",
    });
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);

  if (!isMatch) {
    res.status(401).json({
      success: false,
      message: "Invalid credentials",
    });
  }

  const { accessToken, refreshToken } = generateToken(user);

  user.refreshToken = refreshToken;
  await user.save();

  res.cookie("rt", refreshToken, cookieOption);

  res.status(201).json({
    success: true,
    message: "User Login Successfully.",
    data: {
      user: {
        name: user.name,
        email: user.email,
      },
      accessToken,
    },
  });
};

const meController = async (req, res) => {
  try {
    const accessToken = req.headers.authorization?.split(" ")[1];

    if (!accessToken) {
      return res.status(401).json({
        message: "Unauthorized , access token not found or invalid",
      });
    }

    const { id } = verifyAccessToken(accessToken);

    const user = await userModel.findById(id);

    if (!user) {
      return res.status(404).json({
        message: "User Not Found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "User fetched Successfully",
      data: {
        user: {
          name: user.name,
          email: user.email,
        },
      },
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Access token is expired",
    });
  }
};

const refreshController = async (req, res) => {
  const refreshToken = req.cookies.rt;

  if (!refreshToken) {
    res.status(401).json({
      message: "Unauthorized, Refresh Token is not found.",
    });
  }

  try {
    const { id } = verifyRefreshToken(refreshToken);

    const user = await userModel.findById(id);

    if (refreshToken !== user.refreshToken) {
      user.refreshToken = null;
      await user.save();

      res.status(401).json({
        message: "Unathorized, refresh token mismatch.",
      });
    }

    const { accessToken, refreshToken: newRefreshToken } = generateToken(user);

    user.refreshToken = newRefreshToken;
    await user.save();

    res.cookie("rt", refreshToken, cookieOption);

    res.status(200).json({
      success: true,
      message: "Access Token refreshed Successfully.",
      data: {
        user: {
          name: user.name,
          email: user.email,
        },
        accessToken,
      },
    });
  } catch (error) {
    res.status(401).json({
      message: "Unauthorized, refresh token is expired.",
    });
  }
};

export { registerController, loginController, meController, refreshController };
