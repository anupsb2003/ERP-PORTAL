import { useEffect, useState } from "react";
import axios from "axios";

import {
  Search,
  ShieldPlus,
  ShieldMinus,
  ShieldCheck,
  Users,
  GraduationCap,
  Lock,
  X,
} from "lucide-react";

import DashboardLayout from
  "../../components/DashboardLayout";

import {
  getAllUsers,
  updateUserRole,
} from "../../services/adminService";

import {
  getCurrentUser,
} from "../../services/authService";

import type {
  User,
  Role,
} from "../../types/auth";

const RoleManagement = () => {

  const [users, setUsers] =
    useState<User[]>([]);

  const [currentUser, setCurrentUser] =
    useState<User | null>(null);

  const [selectedUser, setSelectedUser] =
    useState<User | null>(null);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {

    const loadUsers = async () => {

      try {

        const [allUsers, admin] =
          await Promise.all([
            getAllUsers(),
            getCurrentUser(),
          ]);

        setUsers(allUsers);
        setCurrentUser(admin);

      } catch {

        setError("Unable to load users.");

      } finally {

        setLoading(false);
      }
    };

    void loadUsers();

  }, []);

  const handleRoleChange = async () => {

    if (!selectedUser || updating) return;

    const newRole: Role =
      selectedUser.role === "ADMIN"
        ? "STUDENT"
        : "ADMIN";

    try {

      setUpdating(true);
      setError("");
      setMessage("");

      const updatedUser = await updateUserRole(
        selectedUser.id,
        newRole
      );

      setUsers((previous) =>
        previous.map((user) =>
          user.id === updatedUser.id
            ? updatedUser
            : user
        )
      );

      setMessage(
        `${updatedUser.fullName}'s role changed to ${newRole}.`
      );

      setSelectedUser(null);

    } catch (error: unknown) {

      if (axios.isAxiosError(error)) {

        setError(
          error.response?.data?.message ||
          "Unable to change user role."
        );

      } else {

        setError("Something went wrong.");
      }

    } finally {

      setUpdating(false);
    }
  };

  const filteredUsers = users.filter((user) => {

    const matchesSearch =
      user.fullName.toLowerCase()
        .includes(search.toLowerCase()) ||
      user.email.toLowerCase()
        .includes(search.toLowerCase());

    const matchesRole =
      filter === "ALL" || user.role === filter;

    return matchesSearch && matchesRole;
  });

  const stats = [
    {
      title: "Total Users",
      value: users.length,
      icon: Users,
      color: "blue",
    },
    {
      title: "Administrators",
      value: users.filter(
        (user) => user.role === "ADMIN"
      ).length,
      icon: ShieldCheck,
      color: "purple",
    },
    {
      title: "Students",
      value: users.filter(
        (user) => user.role === "STUDENT"
      ).length,
      icon: GraduationCap,
      color: "green",
    },
  ];

  return (

    <DashboardLayout
      role="ADMIN"
      title="Role Management"
    >

      <div className="erp-page-heading">
        <h1>Role Management</h1>
        <p>
          Control user permissions and administrator access.
        </p>
      </div>

      <section className="erp-stats-grid">

        {stats.map((stat) => {

          const Icon = stat.icon;

          return (
            <div
              className="erp-stat-card"
              key={stat.title}
            >

              <div
                className={`erp-stat-icon ${stat.color}`}
              >
                <Icon size={24} />
              </div>

              <p>{stat.title}</p>
              <h2>{loading ? "..." : stat.value}</h2>

            </div>
          );
        })}

      </section>

      {message && (
        <div className="erp-success" role="status">
          {message}
        </div>
      )}

      {error && (
        <div className="erp-error" role="alert">
          {error}
        </div>
      )}

      <section className="erp-panel">

        <div className="erp-toolbar">

          <div className="erp-search">

            <Search size={20} />

            <input
              value={search}
              placeholder="Search name or email..."
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

          <select
            className="erp-select"
            value={filter}
            onChange={(e) =>
              setFilter(e.target.value)
            }
          >
            <option value="ALL">All Roles</option>
            <option value="ADMIN">Admin</option>
            <option value="STUDENT">Student</option>
          </select>

        </div>

        {loading ? (

          <div className="erp-empty">
            Loading users...
          </div>

        ) : (

          <div className="erp-table-wrapper">

            <table className="erp-table">

              <thead>
                <tr>
                  <th>ID</th>
                  <th>User</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {filteredUsers.map((user) => (

                  <tr key={user.id}>

                    <td>#{user.id}</td>

                    <td>

                      <div className="erp-table-user">

                        <div className="erp-user-avatar">
                          {user.fullName
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <div>
                          <strong>{user.fullName}</strong>
                          <p>{user.email}</p>
                        </div>

                      </div>

                    </td>

                    <td>

                      <span
                        className={`erp-badge ${
                          user.role.toLowerCase()
                        }`}
                      >
                        {user.role}
                      </span>

                    </td>

                    <td>

                      {currentUser?.id === user.id ? (

                        <span className="erp-locked">
                          <Lock size={15} />
                          Your Account
                        </span>

                      ) : (

                        <button
                          className={
                            user.role === "ADMIN"
                              ? "erp-danger-button"
                              : "erp-promote-button"
                          }
                          disabled={
                            updating || !currentUser
                          }
                          onClick={() => {
                            setError("");
                            setSelectedUser(user);
                          }}
                        >

                          {user.role === "ADMIN" ? (

                            <>
                              <ShieldMinus size={17} />
                              Revoke Admin
                            </>

                          ) : (

                            <>
                              <ShieldPlus size={17} />
                              Make Admin
                            </>

                          )}

                        </button>

                      )}

                    </td>

                  </tr>

                ))}

                {filteredUsers.length === 0 && (
                  <tr>
                    <td colSpan={4}>
                      <div className="erp-empty">
                        No users found.
                      </div>
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        )}

      </section>

      {selectedUser && (

        <div className="erp-modal-overlay">

          <div
            className="erp-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="role-confirm-title"
          >

            <button
              className="erp-modal-close"
              aria-label="Close dialog"
              disabled={updating}
              onClick={() => setSelectedUser(null)}
            >
              <X size={22} />
            </button>

            <div className="erp-modal-icon">
              <ShieldCheck size={35} />
            </div>

            <h2 id="role-confirm-title">
              Confirm Role Change
            </h2>

            <p>
              Are you sure you want to
              {selectedUser.role === "ADMIN"
                ? " revoke administrator access from "
                : " grant administrator access to "}
              <strong>
                {selectedUser.fullName}
              </strong>?
            </p>

            <div className="erp-role-change">

              <span className="erp-badge">
                {selectedUser.role}
              </span>

              <span>→</span>

              <span className="erp-badge">
                {selectedUser.role === "ADMIN"
                  ? "STUDENT"
                  : "ADMIN"}
              </span>

            </div>

            {error && (
              <div className="erp-error">
                {error}
              </div>
            )}

            <div className="erp-modal-actions">

              <button
                className="erp-secondary-button"
                disabled={updating}
                onClick={() => setSelectedUser(null)}
              >
                Cancel
              </button>

              <button
                className="erp-primary-button"
                disabled={updating}
                onClick={handleRoleChange}
              >
                {updating
                  ? "Updating..."
                  : "Confirm"}
              </button>

            </div>

          </div>

        </div>

      )}

    </DashboardLayout>
  );
};

export default RoleManagement;