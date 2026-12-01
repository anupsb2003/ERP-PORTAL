import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  Wallet,
  ChartNoAxesCombined,
  Settings,
  LogOut,
  Menu,
  X,
  Clock,
  Building2,
} from "lucide-react";
import {
  getCurrentUser,
  logoutUser,
} from "../services/authService";
import "./Dashboard.css";
interface User {
  id: number;
  fullName: string;
  email: string;
  role: string;
}

const Dashboard = () => {

  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await getCurrentUser();
        setUser(response);
      } catch {
        setError("Unable to load user information.");
      }
    };

    fetchUser();
  }, []);

  const handleLogout = () => {
    logoutUser();
    navigate("/login", { replace: true });
  };

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Employees", icon: Users },
    { name: "Attendance", icon: CalendarCheck },
    { name: "Payroll", icon: Wallet },
    { name: "Reports", icon: ChartNoAxesCombined },
    { name: "Settings", icon: Settings },
  ];

  const stats = [
    {
      title: "Total Employees",
      value: "—",
      icon: Users,
      color: "#2563eb",
    },
    {
      title: "Present Today",
      value: "—",
      icon: CalendarCheck,
      color: "#16a34a",
    },
    {
      title: "Pending Leaves",
      value: "—",
      icon: Clock,
      color: "#f59e0b",
    },
    {
      title: "Departments",
      value: "—",
      icon: Building2,
      color: "#8b5cf6",
    },
  ];

  return (
    <div className="erp-dashboard">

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
          <div className="erp-logo">E</div>
          <h2>ERP Portal</h2>

          <button
            className="erp-close-menu"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="erp-navigation">
          {menuItems.map((item, index) => (
            <button
              key={item.name}
              className={`erp-nav-item ${
                index === 0 ? "active" : ""
              }`}
              disabled={index !== 0}
            >
              <item.icon size={20} />
              <span>{item.name}</span>
            </button>
          ))}
        </nav>

        <button
          className="erp-logout"
          onClick={handleLogout}
        >
          <LogOut size={20} />
          Logout
        </button>
      </aside>

      <main className="erp-main">

        <header className="erp-header">
          <div className="erp-header-left">

            <button
              className="erp-menu-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>

            <h3>Dashboard</h3>
          </div>

          <div className="erp-profile">
            <div className="erp-avatar">
              {user?.fullName?.charAt(0).toUpperCase() || "U"}
            </div>

            <div className="erp-profile-info">
              <strong>{user?.fullName || "User"}</strong>
              <span>{user?.role || "Loading..."}</span>
            </div>
          </div>
        </header>

        <section className="erp-content">

          <div className="erp-welcome">
            <h1>
              Welcome back, {
                user?.fullName?.split(" ")[0] || "User"
              }! 👋
            </h1>

            <p>Here's your ERP workspace overview.</p>
          </div>

          {error && <p role="alert">{error}</p>}

          <div className="erp-stats-grid">

            {stats.map((stat) => (
              <div
                className="erp-stat-card"
                key={stat.title}
              >
                <div
                  className="erp-stat-icon"
                  style={{
                    color: stat.color,
                    backgroundColor: `${stat.color}15`,
                  }}
                >
                  <stat.icon size={24} />
                </div>

                <p>{stat.title}</p>
                <h2>{stat.value}</h2>
              </div>
            ))}

          </div>

          <div className="erp-account-card">
            <h2>Account Information</h2>

            <div className="erp-account-grid">

              <div>
                <label>Full Name</label>
                <p>{user?.fullName || "—"}</p>
              </div>

              <div>
                <label>Email Address</label>
                <p>{user?.email || "—"}</p>
              </div>

              <div>
                <label>Employee ID</label>
                <p>{user?.id ?? "—"}</p>
              </div>

              <div>
                <label>Account Role</label>
                <p className="erp-role">
                  {user?.role || "—"}
                </p>
              </div>

            </div>
          </div>

        </section>
      </main>
    </div>
  );
};

export default Dashboard;