import { Outlet, Navigate, useLocation } from "react-router-dom";
import { Suspense } from "react";
import { useSelector } from "react-redux";
import Loader from "../components/ui/loader";

const PublicRoute = () => {
  const location = useLocation();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  if (isAuthenticated && user) {
    return <Navigate to="/app/dashboard" state={{ from: location }} replace />;
  }

  return (
    <Suspense fallback={<Loader />}>
      <Outlet />
    </Suspense>
  );
};

export default PublicRoute;
