import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../app/hooks";
import { logout } from "../features/auth/authSlice";

export default function HomePage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const name = useAppSelector((state) => state.onboarding.personalProfile.name);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <Box
      component="div"
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        gap: 3,
      }}
    >
      <Typography variant="h4">Welcome {name || "User"} 👋</Typography>

      <Button variant="outlined" onClick={handleLogout}>
        Logout
      </Button>
    </Box>
  );
}
