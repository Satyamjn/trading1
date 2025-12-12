import { Navigate, useLocation } from "react-router-dom";

export default function AuthRedirect({ children }) {
  const user = JSON.parse(localStorage.getItem("user"));
  const location = useLocation();

  if (user && user._id) {
    const redirectTo = location.state?.from || "/";
    return <Navigate to={redirectTo} replace />;
  }

  return children;
}
