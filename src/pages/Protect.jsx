import { Navigate, useLocation } from "react-router-dom";

function Protect({ children, role }) {
  const location = useLocation();

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("loggeduser"));
  } catch {
    user = null;
  }

  const storedRole = localStorage.getItem("Role");
  const userRole = user?.role || storedRole;

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  if (role) {
    const allowedRoles = Array.isArray(role) ? role : [role];

    if (!allowedRoles.includes(userRole)) {
      return (
        <Navigate
          to={userRole === "Admin" ? "/admin/dashboard" : "/user"}
          replace
        />
      );
    }
  }

  return children;
}

export default Protect;