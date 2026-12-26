import jwt from "jsonwebtoken";
import { config } from "../config/config.js";

export const generateToken = (user) => {
  const accessToken = jwt.sign({ id: user._id }, config.ACCESS_SECRET_KEY, {
    expiresIn: "15m",
  });
  const refreshToken = jwt.sign({ id: user._id }, config.REFRESH_SECRET_KEY, {
    expiresIn: "7d",
  });

  return { accessToken, refreshToken };
};

export const verifyAccessToken = (token) => {
  const decoded = jwt.verify(token, config.ACCESS_SECRET_KEY);
  return decoded;
};

export const verifyRefreshToken = (token) => {
  const decoded = jwt.verify(token, config.REFRESH_SECRET_KEY);
  return decoded;
};

const cookieOption = {
  httpOnly: true,
  secure: true,
  sameSite: "strict",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

export default cookieOption;
