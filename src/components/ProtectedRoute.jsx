import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || !user._id || user.active_status !== true) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
