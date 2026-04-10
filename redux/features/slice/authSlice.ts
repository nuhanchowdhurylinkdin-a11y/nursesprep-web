// store/slices/authSlice.ts

import { User } from "@/types/user";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  accessToken: string | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  accessToken: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuth: (
      state,
      action: PayloadAction<{
        accessToken: string;
       
      }>,
    ) => {
      state.accessToken = action.payload.accessToken;
      state.isAuthenticated = true;
    },

    updateToken: (state, action: PayloadAction<string>) => {
      state.accessToken = action.payload;
    },

    clearAuth: (state) => {
      
      state.accessToken = null;
      state.isAuthenticated = false;
    },
  },
});

export const { setAuth, updateToken, clearAuth } = authSlice.actions;

export default authSlice.reducer;
