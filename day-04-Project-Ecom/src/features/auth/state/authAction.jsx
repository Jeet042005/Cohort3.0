import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../../../config/api";

export const loginUserAction = createAsyncThunk(
  "auth/login",
  async (credentials, thunkApi) => {
    try {
      console.log("Sending with Credentials", credentials);
      const res = await api.post("/auth/login", credentials);
      localStorage.setItem("Access-Token", res.data.accessToken);
      return res.data;
    } catch (error) {
      return thunkApi.rejectWithValue("Login Failed..");
    }
  },
);

export const hydrateUserAction = createAsyncThunk(
  "auth/hydrate",
  async (_, thunkApi) => {
    const token = localStorage.getItem("Access-Token");

    if (!token) {
      return thunkApi.rejectWithValue("No access token found");
    }

    try {
      const res = await api.get("/auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message || "Hydration failed",
      );
    }
  },
);
