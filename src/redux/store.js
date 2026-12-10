import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";

export function makeStore() {
  return configureStore({
    reducer: {
      auth: authReducer,
    },
  });
}