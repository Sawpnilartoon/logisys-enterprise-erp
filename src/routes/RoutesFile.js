import { memo } from "react";
import {
  Navigate,
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";
import { privateRouteList, publicRouteList } from "./Allpath";
import PublicRoute from "./PublicRoute";
import PrivateRoute from "./PrivateRoute";
import Pagenotfound from "../pages/pagenotfound/Pagenotfound";

const RoutesFile = () => {
  const render = () => {
    return (
      <>
        {/* Default Route */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Public Route List  */}
        {publicRouteList.map(({ title, path, element: Element }) => {
          return (
            <Route key={title} element={<PublicRoute title={title} />}>
              <Route path={path} element={<Element />} />
            </Route>
          );
        })}

        {/* Private Route List */}
        {privateRouteList?.map(({ title, path, access, element: Element }) => (
          <Route
            key={title}
            element={<PrivateRoute allowedRoles={access} title={title} />}
          >
            <Route path={path} element={<Element />} />
          </Route>
        ))}

        {/* 404 Route */}
        <Route path="*" element={<Pagenotfound />} />
      </>
    );
  };

  const router = createBrowserRouter(createRoutesFromElements(render()));

  return <RouterProvider router={router} />;
};

export default memo(RoutesFile);
