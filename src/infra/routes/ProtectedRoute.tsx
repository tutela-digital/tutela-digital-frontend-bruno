import { Navigate, useLocation } from "react-router-dom";
import { Paths } from "../paths";

export function ProtectedRoute({ children }: { children: JSX.Element }) {

  const { isAuthenticated, isLoading } = {
    isAuthenticated: false,
    isLoading: false
  };

  const location = useLocation();

  if (!isAuthenticated && isLoading === false) {
    return (
      <Navigate
        to={Paths.LOGIN}
        state={{ from: location }}
        replace
      />
    )
  } else {
    return children;
  }
}
