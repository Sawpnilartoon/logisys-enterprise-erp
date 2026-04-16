import { Outlet, Navigate, useLocation } from "react-router-dom";
import { Suspense } from "react";
import AppLayout from "../components/layout/AppLayout";
import { useSelector } from "react-redux";
import Loader from "../components/ui/loader";

const PrivateRoute = ({ allowedRoles }) => {
  const location = useLocation();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Restrict access based on role
  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/app/dashboard" replace />;
  }

  return (
    <Suspense fallback={<Loader />}>
      <AppLayout>
        <Outlet />
      </AppLayout>
    </Suspense>
  );
};

export default PrivateRoute;
