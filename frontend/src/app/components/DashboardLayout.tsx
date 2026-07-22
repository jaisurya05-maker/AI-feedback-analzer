import { useState } from "react";
import {
  Link,
  Outlet,
  useLocation,
  useNavigate
} from "react-router";

import { motion } from "motion/react";

import {
  LayoutDashboard,
  MessageSquare,
  Package,
  Brain,
  BarChart3,
  Bell,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
  Search,
  ChevronDown
} from "lucide-react";

const menuItems = [
  {
    icon: LayoutDashboard,
    label: "Dashboard",
    path: "/app"
  },

  {
    icon: MessageSquare,
    label: "Submit Feedback",
    path: "/app/feedback"
  },

  {
    icon: Package,
    label: "Product Reviews",
    path: "/app/product-reviews"
  },


  {
    icon: BarChart3,
    label: "Sentiment Analysis",
    path: "/app/sentiment"
  },

  {
    icon: BarChart3,
    label: "Reports & Analytics",
    path: "/app/reports"
  },

  {
    icon: Bell,
    label: "Notifications",
    path: "/app/notifications",
    badge: false
  },

  {
    icon: Users,
    label: "User Management",
    path: "/app/users"
  },

  {
    icon: Settings,
    label: "Settings",
    path: "/app/settings"
  },
];

export default function DashboardLayout() {

  const location = useLocation();

  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  const [userMenuOpen, setUserMenuOpen] =
    useState(false);

  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  const handleLogout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/login");
  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-background via-background to-teal-50">

      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-border px-4 py-3 flex items-center justify-between">

        <div className="flex items-center gap-2">

          <div className="size-8 rounded-lg bg-gradient-to-br from-primary to-teal-600 flex items-center justify-center">

            <Brain className="size-5 text-white" />

          </div>

          <span className="font-semibold">

            Feedback Analyzer

          </span>

        </div>

        <button
          onClick={() =>
            setSidebarOpen(!sidebarOpen)
          }
          className="p-2 hover:bg-white/50 rounded-lg transition-colors"
        >

          {sidebarOpen ? (
            <X className="size-6" />
          ) : (
            <Menu className="size-6" />
          )}

        </button>

      </div>

      <aside
        className={`fixed top-0 left-0 h-screen w-72 bg-white/80 backdrop-blur-xl border-r border-border p-6 z-40 transition-transform lg:translate-x-0 ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >

        <div className="flex items-center gap-2 mb-8">

          <div className="size-10 rounded-xl bg-gradient-to-br from-primary to-teal-600 flex items-center justify-center">

            <Brain className="size-6 text-white" />

          </div>

          <span className="text-xl font-semibold">

            Feedback Analyzer

          </span>

        </div>

        <div className="relative mb-6">

          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-foreground/40" />

          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-10 pr-4 py-2.5 bg-white/60 backdrop-blur-sm border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
          />

        </div>

        <nav className="space-y-1 mb-8 flex-1 overflow-y-auto max-h-[calc(100vh-300px)]">

          {menuItems.map((item) => {

            const isActive =
              location.pathname ===
              item.path;

            return (

              <Link
                key={item.path}
                to={item.path}
                onClick={() =>
                  setSidebarOpen(false)
                }
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-primary to-teal-600 text-white shadow-md"
                    : "hover:bg-white/60 text-foreground/70"
                }`}
              >

                <item.icon className="size-5" />

                <span className="flex-1">

                  {item.label}

                </span>

                {item.badge && (

                  <span
                    className={`px-2 py-0.5 rounded-full text-xs ${
                      isActive
                        ? "bg-white/20"
                        : "bg-primary text-white"
                    }`}
                  >

                    {item.badge}

                  </span>

                )}

              </Link>

            );

          })}

        </nav>

        <div className="mt-auto pt-6 border-t border-border">

          <div className="relative">

            <button
              onClick={() =>
                setUserMenuOpen(
                  !userMenuOpen
                )
              }
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/60 rounded-xl transition-all"
            >

              <div className="size-10 rounded-full bg-gradient-to-br from-primary to-teal-600 flex items-center justify-center text-white font-semibold">

                {user?.name
                  ?.charAt(0)
                  ?.toUpperCase() || "U"}

              </div>

              <div className="flex-1 text-left">

                <div className="font-medium">

                  {user?.name ||
                    "User"}

                </div>

                <div className="text-sm text-foreground/60">

                  {user?.role ||
                    "Admin"}

                </div>

              </div>

              <ChevronDown
                className={`size-5 transition-transform ${
                  userMenuOpen
                    ? "rotate-180"
                    : ""
                }`}
              />

            </button>

            {userMenuOpen && (

              <motion.div
                initial={{
                  opacity: 0,
                  y: -10
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                className="absolute bottom-full left-0 right-0 mb-2 bg-white/90 backdrop-blur-xl border border-border rounded-xl shadow-lg overflow-hidden"
              >

                <button
                  onClick={
                    handleLogout
                  }
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-primary/10 transition-colors text-destructive"
                >

                  <LogOut className="size-5" />

                  <span>

                    Logout

                  </span>

                </button>

              </motion.div>

            )}

          </div>

        </div>

      </aside>

      <main className="lg:ml-72 min-h-screen pt-20 lg:pt-0">

        <div className="p-6 lg:p-8">

          <Outlet />

        </div>

      </main>

      {sidebarOpen && (

        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 lg:hidden"
          onClick={() =>
            setSidebarOpen(false)
          }
        />

      )}

    </div>
  );
}