import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { initialOnboardingState } from "./initialState";

import { type PersonalProfile, type PaymentInfo } from "../../types/onboarding";

const onboardingSlice = createSlice({
  name: "onboarding",

  initialState: initialOnboardingState,

  reducers: {
    updatePersonalProfile: (state, action: PayloadAction<PersonalProfile>) => {
      state.personalProfile = action.payload;
    },

    updateFavoriteSongs: (state, action: PayloadAction<string[]>) => {
      state.favoriteSongs = action.payload;
    },

    updatePaymentInfo: (state, action: PayloadAction<PaymentInfo>) => {
      state.paymentInfo = action.payload;
    },

    nextStep: (state) => {
      state.currentStep += 1;
    },

    previousStep: (state) => {
      state.currentStep -= 1;
    },

    completeOnboarding: (state) => {
      state.completed = true;
    },

    resetOnboarding: () => initialOnboardingState,
  },
});

export const {
  updatePersonalProfile,
  updateFavoriteSongs,
  updatePaymentInfo,
  nextStep,
  previousStep,
  completeOnboarding,
  resetOnboarding,
} = onboardingSlice.actions;

export default onboardingSlice.reducer;
