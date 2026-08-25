import { createSlice } from "@reduxjs/toolkit";
import { initialAuthState } from "./initialState";

const authSlice = createSlice({
  name: "auth",

  initialState: initialAuthState,

  reducers: {
    login: (state) => {
      state.isLoggedIn = true;
    },

    logout: (state) => {
      state.isLoggedIn = false;
    },
  },
});

export const { login, logout } = authSlice.actions;

export default authSlice.reducer;
