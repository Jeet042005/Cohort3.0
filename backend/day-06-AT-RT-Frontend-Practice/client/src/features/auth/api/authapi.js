import axiosIntance from "../../../utilities/axiosInstance";

export const registerFunction = async (data) => {
  try {
    const res = await axiosIntance.post("/auth/register", {
      name: data.name,
      email: data.email,
      password: data.password,
    });

    return res;
  } catch (error) {
    console.log("Error while registering the user.");
  }
};

export const loginFunction = async (data) => {
  try {
    const res = await axiosIntance.post("/auth/login", {
      email: data.email,
      password: data.password,
    });

    return res;
  } catch (error) {
    console.log("Error in logging the user.");
  }
};
