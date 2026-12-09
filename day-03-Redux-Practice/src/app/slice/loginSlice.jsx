import { createSlice } from "@reduxjs/toolkit";

const stored = localStorage.getItem("LoggedInUser");

const loginSlice = createSlice({
  name: "login",

  initialState: {
    user: stored ? JSON.parse(stored) : null,
    isLoggedIn: stored ? true : false,
  },

  reducers: {
    addUser: (state, action) => {
      state.user = action.payload;
      state.isLoggedIn = true;
    },

    logoutUser: (state) => {
      state.user = null;
      state.isLoggedIn = false;
    },
  },
});

export const { addUser, logoutUser } = loginSlice.actions;

export default loginSlice.reducer;
