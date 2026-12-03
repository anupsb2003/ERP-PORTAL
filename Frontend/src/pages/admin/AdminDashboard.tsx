import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  Users,
  ShieldCheck,
  GraduationCap,
  ArrowUpRight,
} from "lucide-react";

import DashboardLayout from
  "../../components/DashboardLayout";

import {
  getAdminDashboard,
  getAllStudents,
} from "../../services/adminService";

import type {
  AdminStats,
  User,
} from "../../types/auth";

const AdminDashboard = () => {

  const [stats, setStats] =
    useState<AdminStats | null>(null);

  const [students, setStudents] =
    useState<User[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {

  const loadDashboard = async () => {

    try {

      setLoading(true);
      setError("");

      const [statsData, studentData] =
        await Promise.all([
          getAdminDashboard(),
          getAllStudents(),
        ]);

      setStats(statsData);
      setStudents(studentData);

    } catch (error: unknown) {

      if (axios.isAxiosError(error)) {

        console.error("Dashboard API Error:", {
          status: error.response?.status,
          url: error.config?.url,
          data: error.response?.data,
          message: error.message,
        });

        setError(
          `Dashboard error: ${
            error.response?.status || "Network Error"
          } - ${
            error.response?.data?.message ||
            error.message
          }`
        );

      } else {

        console.error(error);
        setError("Something went wrong.");

      }

    } finally {

      setLoading(false);

    }
  };

  void loadDashboard();

}, []);

  const cards = [
    {
      title: "Total Users",
      value: stats
        ? stats.totalStudents + stats.totalAdmins
        : "—",
      icon: Users,
      color: "blue",
    },
    {
      title: "Total Students",
      value: stats?.totalStudents ?? "—",
      icon: GraduationCap,
      color: "green",
    },
    {
      title: "Administrators",
      value: stats?.totalAdmins ?? "—",
      icon: ShieldCheck,
      color: "purple",
    },
  ];

  return (

    <DashboardLayout
      role="ADMIN"
      title="Admin Dashboard"
    >

      <section className="erp-welcome">

        <div>
          <span>ADMINISTRATION PORTAL</span>
          <h1>Welcome back, Admin!</h1>
          <p>
            Manage students and administrator permissions
            from your dashboard.
          </p>
        </div>

        <GraduationCap
          className="erp-welcome-icon"
          size={110}
        />

      </section>

      {error && (
        <div className="erp-error">
          {error}
        </div>
      )}

      <section className="erp-stats-grid">

        {cards.map((card) => {

          const Icon = card.icon;

          return (
            <div
              className="erp-stat-card"
              key={card.title}
            >

              <div
                className={`erp-stat-icon ${card.color}`}
              >
                <Icon size={24} />
              </div>

              <p>{card.title}</p>

              <h2>
                {loading ? "..." : card.value}
              </h2>

            </div>
          );
        })}

      </section>

      <section className="erp-panel">

        <div className="erp-panel-header">

          <div>
            <h2>Registered Students</h2>
            <p>View your registered student accounts.</p>
          </div>

          <Link
            className="erp-primary-button"
            to="/admin/students"
          >
            View All
            <ArrowUpRight size={17} />
          </Link>

        </div>

        <div className="erp-table-wrapper">

          <table className="erp-table">

            <thead>
              <tr>
                <th>ID</th>
                <th>Student Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>

            <tbody>

              {students.slice(0, 5).map((student) => (

                <tr key={student.id}>

                  <td>#{student.id}</td>

                  <td>
                    <div className="erp-table-user">

                      <div className="erp-user-avatar">
                        {student.fullName.charAt(0)}
                      </div>

                      <strong>
                        {student.fullName}
                      </strong>

                    </div>
                  </td>

                  <td>{student.email}</td>

                  <td>
                    <span className="erp-badge student">
                      STUDENT
                    </span>
                  </td>

                </tr>

              ))}

              {!loading && students.length === 0 && (
                <tr>
                  <td colSpan={4}>
                    <div className="erp-empty">
                      No students registered.
                    </div>
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </section>

    </DashboardLayout>
  );
};

export default AdminDashboard;