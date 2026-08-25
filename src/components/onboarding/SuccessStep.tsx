import { Button, Typography, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function SuccessStep() {
  const navigate = useNavigate();

  return (
    <Box sx={{ textAlign: "center" }}>
      <Typography variant="h4" gutterBottom>
        🎉 Onboarding Complete!
      </Typography>

      <Typography variant="body1" sx={{ mb: 4 }}>
        Your onboarding process has been completed successfully.
      </Typography>

      <Button variant="contained" onClick={() => navigate("/home")}>
        Go To Home
      </Button>
    </Box>
  );
}
