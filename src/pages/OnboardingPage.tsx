import StepperLayout from "../components/onboarding/StepperLayout";

import { nextStep, previousStep } from "../features/onboarding/onboardingSlice";

import { useAppDispatch, useAppSelector } from "../app/hooks";

import PersonalProfileForm from "../components/onboarding/PersonalProfileForm";
import FavoriteSongsForm from "../components/onboarding/FavoriteSongsForm";
import PaymentForm from "../components/onboarding/PaymentForm";
import SuccessStep from "../components/onboarding/SuccessStep";

export default function OnboardingPage() {
  const dispatch = useAppDispatch();

  const currentStep = useAppSelector((state) => state.onboarding.currentStep);

  return (
    <StepperLayout currentStep={currentStep}>
      {currentStep === 1 && <PersonalProfileForm />}
      {currentStep === 2 && <FavoriteSongsForm />}
      {currentStep === 3 && <PaymentForm />}
      {currentStep === 4 && <SuccessStep />}
    </StepperLayout>
  );
}
