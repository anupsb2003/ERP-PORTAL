import { useEffect, useState } from "react";

import {
  GraduationCap,
  UserRound,
  Mail,
  ShieldCheck,
  Fingerprint,
} from "lucide-react";

import DashboardLayout from
  "../../components/DashboardLayout";
import axios from "axios";
import {
  getStudentProfile,
} from "../../services/studentService";

import type { User } from "../../types/auth";

interface StudentDashboardProps {
  profileOnly?: boolean;
}

const StudentDashboard = ({
  profileOnly = false,
}: StudentDashboardProps) => {

  const [student, setStudent] =
    useState<User | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

  const loadProfile = async () => {

    try {

      setLoading(true);
      setError("");

      const data = await getStudentProfile();

      setStudent(data);

    } catch (error: unknown) {

      if (axios.isAxiosError(error)) {

        console.error("Student Profile Error:", {
          status: error.response?.status,
          url: error.config?.url,
          data: error.response?.data,
          message: error.message,
        });

        setError(
          `Profile error: ${
            error.response?.status || "Network Error"
          } - ${
            error.response?.data?.message ||
            error.message
          }`
        );

      } else {

        setError("Something went wrong.");

      }

    } finally {

      setLoading(false);

    }
  };

  void loadProfile();

}, []);

  const profileFields = [
    {
      label: "Student ID",
      value: student ? `#${student.id}` : "—",
      icon: Fingerprint,
    },
    {
      label: "Full Name",
      value: student?.fullName || "—",
      icon: UserRound,
    },
    {
      label: "Email Address",
      value: student?.email || "—",
      icon: Mail,
    },
    {
      label: "Account Role",
      value: student?.role || "—",
      icon: ShieldCheck,
    },
  ];

  return (

    <DashboardLayout
      role="STUDENT"
      title={
        profileOnly
          ? "My Profile"
          : "Student Dashboard"
      }
    >

      {!profileOnly && (

        <section className="erp-welcome">

          <div>

            <span>STUDENT PORTAL</span>

            <h1>
              Welcome,{" "}
              {student?.fullName.split(" ")[0] ||
                "Student"}!
            </h1>

            <p>
              Access your personal information
              and academic portal.
            </p>

          </div>

          <GraduationCap
            className="erp-welcome-icon"
            size={110}
          />

        </section>

      )}

      {error && (
        <div className="erp-error">{error}</div>
      )}

      {loading ? (

        <div className="erp-empty">
          Loading your profile...
        </div>

      ) : student && (

        <section className="erp-panel">

          <div className="erp-student-profile">

            <div className="erp-large-avatar">
              {student.fullName.charAt(0).toUpperCase()}
            </div>

            <h2>{student.fullName}</h2>

            <p>{student.email}</p>

            <span className="erp-badge student">
              STUDENT
            </span>

          </div>

          <div className="erp-profile-grid">

            {profileFields.map((field) => {

              const Icon = field.icon;

              return (

                <div
                  className="erp-profile-field"
                  key={field.label}
                >

                  <div className="erp-stat-icon blue">
                    <Icon size={21} />
                  </div>

                  <div>
                    <p>{field.label}</p>
                    <strong>{field.value}</strong>
                  </div>

                </div>

              );
            })}

          </div>

        </section>

      )}

    </DashboardLayout>
  );
};

export default StudentDashboard;