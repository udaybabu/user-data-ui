import path from "path";
import React, { PropsWithChildren } from "react";
import { ErrorBoundary } from "react-error-boundary";
import GlobalError from "../routes/GlobalError";

import {
  createBrowserRouter,
  RouterProvider,
  type RouteObject,
} from "react-router-dom";
import Dashboard from "../pages/Dashboard/Dashboard";

const SuspenseWrapper: React.FC<PropsWithChildren> = ({ children }) => {
  return (
    <React.Suspense fallback={<div>Loading...</div>}>{children}</React.Suspense>
  );
};

const Login = React.lazy(() => import("../pages/Login/Login"));

export const PATHS = {
  ROOT: "/",
  LOGIN: "/login",
  DASHBOARD: "/dashboard",
};

const LoginRouter: RouteObject = {
  path: PATHS.LOGIN,
  element: (
    <SuspenseWrapper>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
        <Login />
      </div>
    </SuspenseWrapper>
  ),
};

const DashboardRouter: RouteObject = {
  path: PATHS.DASHBOARD,
  element:(<SuspenseWrapper>
       <Dashboard />
  </SuspenseWrapper>)
}
const router = createBrowserRouter([
  {
    path: PATHS.ROOT,
    errorElement: (
      <GlobalError error={new Error()} resetErrorBoundary={() => {}} />
    ),
    children: [LoginRouter,
      DashboardRouter,
    ],
  },
]);

const PageRoutes = () => {
  return (
    <ErrorBoundary FallbackComponent={GlobalError}>
      <RouterProvider router={router} />
    </ErrorBoundary>
  );
};

export default PageRoutes;
