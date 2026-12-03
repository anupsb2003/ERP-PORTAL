import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import {
  NavLink,
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  GraduationCap,
  LayoutDashboard,
  Users,
  ShieldCheck,
  UserRound,
  LogOut,
  Menu,
  X,
} from "lucide-react";

import {
  getCurrentUser,
  logoutUser,
} from "../services/authService";

import type { Role, User } from "../types/auth";

import "../styles/Dashboard.css";

interface DashboardLayoutProps {
  children: ReactNode;
  role: Role;
  title: string;
}

const DashboardLayout = ({
  children,
  role,
  title,
}: DashboardLayoutProps) => {

  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  const [user, setUser] =
    useState<User | null>(null);

  useEffect(() => {

    let active = true;

    getCurrentUser()
      .then((data) => {
        if (active) setUser(data);
      })
      .catch(() => {
        if (active) setUser(null);
      });

    return () => {
      active = false;
    };

  }, []);

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  const adminMenu = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Students",
      path: "/admin/students",
      icon: Users,
    },
    {
      name: "Role Management",
      path: "/admin/roles",
      icon: ShieldCheck,
    },
  ];

  const studentMenu = [
    {
      name: "Dashboard",
      path: "/student/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "My Profile",
      path: "/student/profile",
      icon: UserRound,
    },
  ];

  const menu =
    role === "ADMIN"
      ? adminMenu
      : studentMenu;

  const handleLogout = () => {
    logoutUser();
    navigate("/login", { replace: true });
  };

  return (

    <div className="erp-layout">

      {sidebarOpen && (
        <div
          className="erp-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`erp-sidebar ${
          sidebarOpen ? "open" : ""
        }`}
      >

        <div className="erp-brand">

          <div className="erp-brand-icon">
            <GraduationCap size={28} />
          </div>

          <div>
            <h2>Campus ERP</h2>
            <p>
              {role === "ADMIN"
                ? "Admin Portal"
                : "Student Portal"}
            </p>
          </div>

          <button
            className="erp-close"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            <X />
          </button>

        </div>

        <div className="erp-menu-label">
          MAIN MENU
        </div>

        <nav className="erp-navigation">

          {menu.map((item) => {

            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `erp-nav-link ${
                    isActive ? "active" : ""
                  }`
                }
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}

        </nav>

        <div className="erp-sidebar-bottom">

          <button
            className="erp-logout"
            onClick={handleLogout}
          >
            <LogOut size={20} />
            Logout
          </button>

        </div>

      </aside>

      <div className="erp-main">

        <header className="erp-topbar">

          <div className="erp-topbar-left">

            <button
              className="erp-menu-toggle"
              aria-label="Open sidebar"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>

            <h2>{title}</h2>

          </div>

          <div className="erp-profile">

            <div className="erp-profile-avatar">
              {user?.fullName
                .charAt(0)
                .toUpperCase() || "U"}
            </div>

            <div className="erp-profile-details">
              <strong>
                {user?.fullName || "User"}
              </strong>

              <span>{role}</span>
            </div>

          </div>

        </header>

        <main className="erp-content">
          {children}
        </main>

      </div>

    </div>
  );
};

export default DashboardLayout;