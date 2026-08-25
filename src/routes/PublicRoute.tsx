import { Navigate } from "react-router-dom";

import { useAppSelector } from "../app/hooks";

interface PublicRouteProps {
  children: React.ReactNode;
}

export default function PublicRoute({ children }: PublicRouteProps) {
  const isLoggedIn = useAppSelector((state) => state.auth.isLoggedIn);

  const completed = useAppSelector((state) => state.onboarding.completed);

  if (isLoggedIn && completed) {
    return <Navigate to="/home" replace />;
  }

  if (isLoggedIn && !completed) {
    return <Navigate to="/onboarding" replace />;
  }

  return children;
}
