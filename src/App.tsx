import { createBrowserRouter, RouterProvider } from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";
import LandingPage from "./pages/LandingPage";
import RegisterBusinessPage from "./pages/RegisterBusinessPage";
import AdminAgenda from "./pages/admin/AdminAgenda";
import AdminDashboardView from "./pages/admin/AdminDashboardView";
import AdminServices from "./pages/admin/AdminServices";
import AdminClients from "./pages/admin/AdminClients";
import AdminSettings from "./pages/admin/AdminSettings";
import BusinessPage from "./pages/BusinessPage";
import BookingConfirmPage from "./pages/BookingConfirmPage";
import RoleSelection from "./pages/RoleSelection";
import ClientRegister from "./pages/client/ClientRegister";
import ClientExplore from "./pages/client/ClientExplore";

const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />
  },
  {
    path: "/role",
    element: <RoleSelection />
  },
  {
    path: "/register",
    element: <RegisterBusinessPage />
  },
  {
    path: "/client/register",
    element: <ClientRegister />
  },
  {
    path: "/client/explore",
    element: <ClientExplore />
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { index: true, element: <AdminAgenda /> },
      { path: "dashboard", element: <AdminDashboardView /> },
      { path: "services", element: <AdminServices /> },
      { path: "clients", element: <AdminClients /> },
      { path: "settings", element: <AdminSettings /> }
    ]
  },
  {
    path: "/:slug",
    element: <PublicLayout />,
    children: [
      { index: true, element: <BusinessPage /> },
      { path: "confirm", element: <BookingConfirmPage /> }
    ]
  }
]);

export default function App() {
  return <RouterProvider router={router} />;
}
