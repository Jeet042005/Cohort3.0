import { api } from "../../../config/api";

export const hydrateApi = async () => {
  const token = localStorage.getItem("Access-Token");

  try {
    const res = await api.get("/auth/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return res;
  } catch (error) {
    console.log("Status Code:", error.response?.status);
    console.log("Backend Error:", error.response?.data);

    throw error;
  }
};
