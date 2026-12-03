import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";

import AdminDashboard from
  "./pages/admin/AdminDashboard";

import Students from
  "./pages/admin/Students";

import RoleManagement from
  "./pages/admin/RoleManagement";

import StudentDashboard from
  "./pages/student/StudentDashboard";

import ProtectedRoute from
  "./components/ProtectedRoute";

import Unauthorized from
  "./pages/Unauthorized";

import "./styles/Dashboard.css";

const App = () => {

  return (

    <BrowserRouter>

      <Routes>

        {/* Public Routes */}

        <Route
          path="/"
          element={
            <Navigate to="/login" replace />
          }
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        {/* Admin Routes */}

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/students"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <Students />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/roles"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <RoleManagement />
            </ProtectedRoute>
          }
        />

        {/* Student Routes */}

        <Route
          path="/student/dashboard"
          element={
            <ProtectedRoute allowedRoles={["STUDENT"]}>
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/profile"
          element={
            <ProtectedRoute allowedRoles={["STUDENT"]}>
              <StudentDashboard profileOnly />
            </ProtectedRoute>
          }
        />

        {/* Unauthorized */}

        <Route
          path="/unauthorized"
          element={<Unauthorized />}
        />

        {/* Invalid Routes */}

        <Route
          path="*"
          element={
            <Navigate to="/login" replace />
          }
        />

      </Routes>

    </BrowserRouter>
  );
};

export default App;