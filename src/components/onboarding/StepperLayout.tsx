import { Box, Button, Paper, Step, StepLabel, Stepper } from "@mui/material";

interface StepperLayoutProps {
  currentStep: number;

  children: React.ReactNode;

  onNext?: () => void;

  onPrevious?: () => void;

  disableNext?: boolean;
}

const steps = ["Profile", "Songs", "Payment", "Success"];

export default function StepperLayout({
  currentStep,
  children,
  onNext,
  onPrevious,
  disableNext,
}: StepperLayoutProps) {
  return (
    <Box sx={{ maxWidth: 800, mx: "auto", mt: 5 }}>
      <Stepper activeStep={currentStep - 1}>
        {steps.map((step) => (
          <Step key={step}>
            <StepLabel>{step}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Paper sx={{ mt: 4, p: 4 }}>{children}</Paper>

      <Box component="div" sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
        <Button
          variant="outlined"
          onClick={onPrevious}
          disabled={currentStep === 1}
        >
          Previous
        </Button>

        {/* {currentStep < 4 && (
          <Button variant="contained" onClick={onNext} disabled={disableNext}>
            Next
          </Button>
        )} */}
      </Box>
    </Box>
  );
}
