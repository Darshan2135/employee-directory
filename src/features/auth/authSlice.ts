import { createSlice } from "@reduxjs/toolkit";

export interface AuthState {
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  isAuthenticated: false
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signIn: (state) => {
      state.isAuthenticated = true;
    },
    signOut: (state) => {
      state.isAuthenticated = false;
    },
    toggleAuth: (state) => {
      state.isAuthenticated = !state.isAuthenticated;
    }
  }
});

export const { signIn, signOut, toggleAuth } = authSlice.actions;
export default authSlice.reducer;
