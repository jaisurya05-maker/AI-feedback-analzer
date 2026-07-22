import { createBrowserRouter } from "react-router";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardLayout from "./components/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import SubmitFeedback from "./pages/SubmitFeedback";
import ProductReviews from "./pages/ProductReviews";
import SentimentAnalysis from "./pages/SentimentAnalysis";
import ReportsAnalytics from "./pages/ReportsAnalytics";
import Notifications from "./pages/Notifications";
import UserManagement from "./pages/UserManagement";
import Settings from "./pages/Settings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/register",
    Component: RegisterPage,
  },
  {
    path: "/app",
    Component: DashboardLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: "feedback", Component: SubmitFeedback },
      { path: "product-reviews", Component: ProductReviews },
      { path: "sentiment", Component: SentimentAnalysis },
      { path: "reports", Component: ReportsAnalytics },
      { path: "notifications", Component: Notifications },
      { path: "users", Component: UserManagement },
      { path: "settings", Component: Settings },
    ],
  },
 
]);
