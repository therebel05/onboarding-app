import { type OnboardingState } from "../../types/onboarding";

export const initialOnboardingState: OnboardingState = {
  currentStep: 1,

  personalProfile: {
    name: "",
    age: "",
    email: "",
    profilePicture: "",
  },

  favoriteSongs: [],

  paymentInfo: {
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  },

  completed: false,
};
