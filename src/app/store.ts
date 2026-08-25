import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice";
import onboardingReducer from "../features/onboarding/onboardingSlice";

import {
  loadAuthState,
  loadOnboardingState,
  saveAuthState,
  saveOnboardingState,
} from "../utils/localStorage";

import { initialAuthState } from "../features/auth/initialState";
import { initialOnboardingState } from "../features/onboarding/initialState";

const preloadedState = {
  auth: loadAuthState() ?? initialAuthState,
  onboarding: loadOnboardingState() ?? initialOnboardingState,
};

export const store = configureStore({
  reducer: {
    auth: authReducer,
    onboarding: onboardingReducer,
  },

  preloadedState,
});

store.subscribe(() => {
  const state = store.getState();

  saveAuthState(state.auth);
  saveOnboardingState(state.onboarding);
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
