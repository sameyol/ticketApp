import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const activeUser = JSON.parse(localStorage.getItem("activeUser"));

  // Check if token exists and is valid
  if (!activeUser || !activeUser.token) {
    return <Navigate to="/auth/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
