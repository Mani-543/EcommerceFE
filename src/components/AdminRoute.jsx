import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {
  let userInfo = null;

  try {
    userInfo = JSON.parse(localStorage.getItem("userInfo"));
  } catch (error) {
    userInfo = null;
  }

  if (!userInfo) {
    return <Navigate to="/login" replace />;
  }

  if (!userInfo.isAdmin) {
    return <h2>Access Denied (Admin Only)</h2>;
  }

  return children;
}

export default AdminRoute;