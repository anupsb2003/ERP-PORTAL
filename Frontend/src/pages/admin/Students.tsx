import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import axios from "axios";

import {
  Search,
  Plus,
  Pencil,
  X,
  Users,
  GraduationCap,
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
} from "lucide-react";

import DashboardLayout from
  "../../components/DashboardLayout";

import {
  getAllStudents,
  addStudent,
  updateStudent,
} from "../../services/adminService";

import type { User } from "../../types/auth";

import "./Students.css";


interface StudentForm {
  fullName: string;
  email: string;
  password: string;
}

const initialForm: StudentForm = {
  fullName: "",
  email: "",
  password: "",
};


const Students = () => {

  const [students, setStudents] =
    useState<User[]>([]);

  const [search, setSearch] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  const [formError, setFormError] =
    useState("");

  const [showModal, setShowModal] =
    useState(false);

  const [showPassword, setShowPassword] =
    useState(false);

  const [editingStudent, setEditingStudent] =
    useState<User | null>(null);

  const [formData, setFormData] =
    useState<StudentForm>(initialForm);

  const [currentPage, setCurrentPage] =
    useState(1);

  const [pageSize, setPageSize] =
    useState(10);


  // Load students

  const loadStudents = async () => {

    try {

      setLoading(true);
      setError("");

      const data = await getAllStudents();

      setStudents(data);

    } catch (error: unknown) {

      if (axios.isAxiosError(error)) {

        setError(
          error.response?.data?.message ||
          `Unable to load students (${
            error.response?.status || "Network Error"
          })`
        );

      } else {

        setError("Unable to load students.");
      }

    } finally {

      setLoading(false);
    }
  };


  useEffect(() => {

    void loadStudents();

  }, []);


  // Open Add Student modal

  const handleAddStudent = () => {

    setEditingStudent(null);
    setFormData(initialForm);
    setFormError("");
    setSuccess("");
    setShowPassword(false);
    setShowModal(true);
  };


  // Open Edit Student modal

  const handleEditStudent = (student: User) => {

    setEditingStudent(student);

    setFormData({
      fullName: student.fullName,
      email: student.email,
      password: "",
    });

    setFormError("");
    setSuccess("");
    setShowModal(true);
  };


  // Close modal

  const closeModal = () => {

    if (saving) return;

    setShowModal(false);
    setEditingStudent(null);
    setFormData(initialForm);
    setFormError("");
    setShowPassword(false);
  };


  // Handle form changes

  const handleChange = (
    field: keyof StudentForm,
    value: string
  ) => {

    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setFormError("");
  };


  // Add or update student

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {

    event.preventDefault();

    if (saving) return;

    setFormError("");
    setSuccess("");

    if (!formData.fullName.trim()) {

      setFormError("Full name is required.");
      return;
    }

    if (!formData.email.trim()) {

      setFormError("Email address is required.");
      return;
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email.trim())) {

      setFormError("Enter a valid email address.");
      return;
    }

    if (
      !editingStudent &&
      formData.password.length < 8
    ) {

      setFormError(
        "Password must contain at least 8 characters."
      );

      return;
    }

    if (
      !editingStudent &&
      new TextEncoder()
        .encode(formData.password).length > 72
    ) {

      setFormError("Password exceeds 72 bytes.");
      return;
    }

    try {

      setSaving(true);

      if (editingStudent) {

        // Update existing student

        const updated = await updateStudent(
          editingStudent.id,
          {
            fullName: formData.fullName.trim(),
            email: formData.email.trim(),
          }
        );

        setStudents((previous) =>
          previous.map((student) =>
            student.id === updated.id
              ? updated
              : student
          )
        );

        setSuccess(
          "Student details updated successfully."
        );

      } else {

        // Add new student

        const created = await addStudent({
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          password: formData.password,
        });

        setStudents((previous) => [
          created,
          ...previous,
        ]);

        setSearch("");
        setCurrentPage(1);

        setSuccess(
          "Student added successfully."
        );
      }

      setShowModal(false);
      setEditingStudent(null);
      setFormData(initialForm);
      setShowPassword(false);

    } catch (error: unknown) {

      if (axios.isAxiosError(error)) {

        setFormError(
          error.response?.data?.message ||
          `Unable to save student (${
            error.response?.status || "Network Error"
          })`
        );

      } else {

        setFormError("Something went wrong.");
      }

    } finally {

      setSaving(false);
    }
  };


  // Search functionality

  const filteredStudents = students.filter(
    (student) => {

      const query = search.trim().toLowerCase();

      return (
        student.fullName.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        String(student.id).includes(query)
      );
    }
  );


  // Pagination

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStudents.length / pageSize)
  );

  const activePage = Math.min(
    currentPage,
    totalPages
  );

  const startIndex =
    (activePage - 1) * pageSize;

  const paginatedStudents =
    filteredStudents.slice(
      startIndex,
      startIndex + pageSize
    );


  return (

    <DashboardLayout
      role="ADMIN"
      title="Students"
    >

      <div className="students-page">

        {/* Page Header */}

        <div className="students-header">

          <div>
            <h1>Student Management</h1>

            <p>
              Add, view and manage registered students.
            </p>
          </div>

          <button
            className="student-add-button"
            onClick={handleAddStudent}
          >
            <Plus size={20} />
            Add Student
          </button>

        </div>


        {/* Statistics */}

        <div className="student-stats">

          <div className="student-stat-card">

            <div className="student-stat-icon blue">
              <Users size={25} />
            </div>

            <div>
              <p>Total Students</p>
              <h2>
                {loading ? "..." : students.length}
              </h2>
            </div>

          </div>

          <div className="student-stat-card">

            <div className="student-stat-icon green">
              <GraduationCap size={25} />
            </div>

            <div>
              <p>Student Accounts</p>
              <h2>
                {loading ? "..." : students.length}
              </h2>
            </div>

          </div>

        </div>


        {/* Messages */}

        {success && (
          <div
            className="student-success-message"
            role="status"
          >
            {success}

            <button
              aria-label="Dismiss message"
              onClick={() => setSuccess("")}
            >
              <X size={17} />
            </button>
          </div>
        )}

        {error && (
          <div
            className="student-error-message"
            role="alert"
          >
            {error}
          </div>
        )}


        {/* Student Table */}

        <section className="student-table-card">

          <div className="student-table-toolbar">

            <div className="student-search">

              <Search size={20} />

              <input
                type="text"
                value={search}
                aria-label="Search students"
                placeholder="Search name, email or ID..."
                onChange={(event) => {
                  setSearch(event.target.value);
                  setCurrentPage(1);
                }}
              />

            </div>

            <div className="student-table-controls">

              <select
                value={pageSize}
                aria-label="Students per page"
                onChange={(event) => {
                  setPageSize(
                    Number(event.target.value)
                  );
                  setCurrentPage(1);
                }}
              >
                <option value={5}>5 per page</option>
                <option value={10}>10 per page</option>
                <option value={20}>20 per page</option>
                <option value={50}>50 per page</option>
              </select>

              <button
                className="student-refresh"
                aria-label="Refresh students"
                disabled={loading}
                onClick={() => void loadStudents()}
              >
                <RefreshCw
                  size={19}
                  className={
                    loading ? "student-spinning" : ""
                  }
                />
              </button>

            </div>

          </div>


          {loading ? (

            <div className="student-empty">
              Loading students...
            </div>

          ) : (

            <div className="student-table-scroll">

              <table className="student-table">

                <thead>

                  <tr>
                    <th>Sl No.</th>
                    <th>Student ID</th>
                    <th>Full Name</th>
                    <th>Email Address</th>
                    <th>Role</th>
                    <th>Actions</th>
                  </tr>

                </thead>

                <tbody>

                  {paginatedStudents.map(
                    (student, index) => (

                    <tr key={student.id}>

                      <td>
                        {startIndex + index + 1}
                      </td>

                      <td>
                        #{student.id}
                      </td>

                      <td>

                        <div className="student-name">

                          <div className="student-avatar">
                            {student.fullName
                              .charAt(0)
                              .toUpperCase()}
                          </div>

                          <strong>
                            {student.fullName}
                          </strong>

                        </div>

                      </td>

                      <td>{student.email}</td>

                      <td>
                        <span className="student-role">
                          STUDENT
                        </span>
                      </td>

                      <td>

                        <button
                          className="student-edit-button"
                          onClick={() =>
                            handleEditStudent(student)
                          }
                        >
                          <Pencil size={16} />
                          Edit
                        </button>

                      </td>

                    </tr>

                  ))}

                  {paginatedStudents.length === 0 && (

                    <tr>

                      <td colSpan={6}>

                        <div className="student-empty">

                          <GraduationCap size={45} />

                          <h3>No students found</h3>

                          <p>
                            Add a student or change
                            your search.
                          </p>

                        </div>

                      </td>

                    </tr>

                  )}

                </tbody>

              </table>

            </div>

          )}


          {/* Pagination */}

          <div className="student-pagination">

            <p>

              Showing{" "}

              {filteredStudents.length === 0
                ? 0
                : startIndex + 1}

              {" "}-{" "}

              {Math.min(
                startIndex + pageSize,
                filteredStudents.length
              )}

              {" "}of {filteredStudents.length} students

            </p>

            <div className="student-page-buttons">

              <button
                aria-label="Previous page"
                disabled={activePage === 1}
                onClick={() =>
                  setCurrentPage(activePage - 1)
                }
              >
                <ChevronLeft size={18} />
              </button>

              <span>
                {activePage} / {totalPages}
              </span>

              <button
                aria-label="Next page"
                disabled={activePage >= totalPages}
                onClick={() =>
                  setCurrentPage(activePage + 1)
                }
              >
                <ChevronRight size={18} />
              </button>

            </div>

          </div>

        </section>


        {/* Add / Edit Modal */}

        {showModal && (

          <div
            className="student-modal-overlay"
            onClick={closeModal}
          >

            <div
              className="student-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="student-modal-title"
              onClick={(event) =>
                event.stopPropagation()
              }
            >

              <div className="student-modal-header">

                <div>

                  <h2 id="student-modal-title">

                    {editingStudent
                      ? "Edit Student"
                      : "Add New Student"}

                  </h2>

                  <p>

                    {editingStudent
                      ? "Update student information."
                      : "Create a new student account."}

                  </p>

                </div>

                <button
                  className="student-modal-close"
                  aria-label="Close modal"
                  disabled={saving}
                  onClick={closeModal}
                >
                  <X size={23} />
                </button>

              </div>


              <form
                className="student-form"
                onSubmit={handleSubmit}
              >

                {formError && (
                  <div
                    className="student-error-message"
                    role="alert"
                  >
                    {formError}
                  </div>
                )}


                {/* Full Name */}

                <div className="student-form-group">

                  <label htmlFor="student-full-name">
                    Full Name
                  </label>

                  <div className="student-input">

                    <UserRound size={19} />

                    <input
                      id="student-full-name"
                      type="text"
                      placeholder="Enter full name"
                      value={formData.fullName}
                      maxLength={100}
                      required
                      onChange={(event) =>
                        handleChange(
                          "fullName",
                          event.target.value
                        )
                      }
                    />

                  </div>

                </div>


                {/* Email */}

                <div className="student-form-group">

                  <label htmlFor="student-email">
                    Email Address
                  </label>

                  <div className="student-input">

                    <Mail size={19} />

                    <input
                      id="student-email"
                      type="email"
                      placeholder="Enter email address"
                      value={formData.email}
                      maxLength={254}
                      required
                      onChange={(event) =>
                        handleChange(
                          "email",
                          event.target.value
                        )
                      }
                    />

                  </div>

                </div>


                {/* Password - only for new students */}

                {!editingStudent && (

                  <div className="student-form-group">

                    <label htmlFor="student-password">
                      Initial Password
                    </label>

                    <div className="student-input">

                      <LockKeyhole size={19} />

                      <input
                        id="student-password"
                        type={
                          showPassword
                            ? "text"
                            : "password"
                        }
                        placeholder="Minimum 8 characters"
                        value={formData.password}
                        autoComplete="new-password"
                        minLength={8}
                        required
                        onChange={(event) =>
                          handleChange(
                            "password",
                            event.target.value
                          )
                        }
                      />

                      <button
                        type="button"
                        aria-label={
                          showPassword
                            ? "Hide password"
                            : "Show password"
                        }
                        onClick={() =>
                          setShowPassword(
                            !showPassword
                          )
                        }
                      >

                        {showPassword
                          ? <EyeOff size={19} />
                          : <Eye size={19} />}

                      </button>

                    </div>

                    <small>
                      Share the initial password securely
                      with the student.
                    </small>

                  </div>

                )}


                {/* Fixed Role */}

                <div className="student-form-group">

                  <label htmlFor="student-role">
                    Account Role
                  </label>

                  <div className="student-input disabled">

                    <GraduationCap size={19} />

                    <input
                      id="student-role"
                      value="STUDENT"
                      disabled
                    />

                  </div>

                </div>


                {/* Form Actions */}

                <div className="student-modal-actions">

                  <button
                    type="button"
                    className="student-cancel-button"
                    disabled={saving}
                    onClick={closeModal}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="student-add-button"
                    disabled={saving}
                  >

                    {saving
                      ? "Saving..."
                      : editingStudent
                        ? "Save Changes"
                        : "Add Student"}

                  </button>

                </div>

              </form>

            </div>

          </div>

        )}

      </div>

    </DashboardLayout>
  );
};

export default Students;