import { lazy } from "react";

const LoginPage = lazy(() => import("../pages/login/LoginPage"));
const DashboardPage = lazy(() => import("../pages/dashboard/DashboardPage"));
const InquiryPage = lazy(() => import("../pages/inquiry/InquiryPage"));
const VendorQuotePage = lazy(
  () => import("../pages/vendorQuotes/VendorQuotePage"),
);
const UsersPage = lazy(() => import("../pages/users/UsersPage"));
const RolesPage = lazy(() => import("../pages/roles/RolesPage"));
const ReportsPage = lazy(() => import("../pages/reports/ReportsPage"));
const ProfilePage = lazy(() => import("../pages/profile/ProfilePage"));

export const publicRouteList = [
  {
    title: "Login",
    path: "/login",
    element: LoginPage,
  },
];

export const privateRouteList = [
  {
    title: "Dashboard",
    path: "/app/dashboard",
    element: DashboardPage,
    access: ["Admin", "Manager", "Operator", "Viewer"],
  },
  {
    title: "Inquiries",
    path: "/app/inquiries",
    element: InquiryPage,
    access: ["Admin", "Manager", "Operator", "Viewer"],
  },
  {
    title: "Vendor Quotes",
    path: "/app/vendor-quotes",
    element: VendorQuotePage,
    access: ["Admin", "Manager", "Operator", "Viewer"],
  },
  {
    title: "Users",
    path: "/app/users",
    element: UsersPage,
    access: ["Admin"],
  },
  {
    title: "Roles",
    path: "/app/roles",
    element: RolesPage,
    access: ["Admin"],
  },
  {
    title: "Reports",
    path: "/app/reports",
    element: ReportsPage,
    access: ["Admin", "Manager", "Viewer"],
  },
  {
    title: "Profile",
    path: "/app/profile",
    element: ProfilePage,
    access: ["Admin", "Manager", "Operator", "Viewer"],
  },
];
