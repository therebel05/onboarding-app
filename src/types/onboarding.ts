export interface PersonalProfile {
  name: string;
  age: number | "";
  email: string;
  profilePicture: string;
}

export interface PaymentInfo {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
}

export interface OnboardingState {
  currentStep: number;
  personalProfile: PersonalProfile;
  favoriteSongs: string[];
  paymentInfo: PaymentInfo;
  completed: boolean;
}
