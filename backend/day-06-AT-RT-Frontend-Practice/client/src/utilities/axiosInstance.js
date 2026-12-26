import axios from "axios";
import { AuthContext } from "../shared/state/AuthProvider";
import { useContext } from "react";

const axiosIntance = axios.create({
  baseURL: "http://localhost:5173/api",
  withCredentials: true,
});

axiosIntance.interceptors.request.use(
  (config) => {
    const { accessToken } = useContext(AuthContext);

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

axiosIntance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const { accessToken, setAccessToken } = useContext(AuthContext);

    if (
      error.response &&
      error.response.status === 401 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      try {
        const response = await axiosIntance.get("/auth/refresh");
        setAccessToken(response.data.data.accessToken);

        error.config.headers.Authorization = `Bearer ${accessToken}`;

        return axiosIntance(originalRequest);
      } catch (error) {
        return Promise.reject(error);
      }
    }
  },
);

export default axiosIntance;
