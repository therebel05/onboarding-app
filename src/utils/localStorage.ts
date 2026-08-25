import type { OnboardingState } from "../types/onboarding";
import type { AuthState } from "../types/auth";

const STORAGE_KEY = "onboardingState";

export const saveOnboardingState = (state: OnboardingState) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error(error);
  }
};

export const loadOnboardingState = (): OnboardingState | undefined => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);

    if (!data) {
      return undefined;
    }

    return JSON.parse(data);
  } catch (error) {
    console.error(error);
    return undefined;
  }
};

const AUTH_KEY = "authState";

export const saveAuthState = (state: AuthState) => {
  localStorage.setItem(AUTH_KEY, JSON.stringify(state));
};

export const loadAuthState = (): AuthState | undefined => {
  const data = localStorage.getItem(AUTH_KEY);

  return data ? JSON.parse(data) : undefined;
};
