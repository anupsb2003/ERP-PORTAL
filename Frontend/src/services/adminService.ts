import api from "./api";

import type {
  User,
  Role,
  AdminStats,
  CreateStudentRequest,
  UpdateStudentRequest,
} from "../types/auth";


// Get dashboard statistics

export const getAdminDashboard =
  async (): Promise<AdminStats> => {

    const response = await api.get<AdminStats>(
      "/admin/dashboard"
    );

    return response.data;
  };


// Get all students

export const getAllStudents =
  async (): Promise<User[]> => {

    const response = await api.get<User[]>(
      "/admin/students"
    );

    return response.data;
  };


// Get student by ID

export const getStudentById = async (
  id: number
): Promise<User> => {

  const response = await api.get<User>(
    `/admin/students/${id}`
  );

  return response.data;
};


// Add new student

export const addStudent = async (
  data: CreateStudentRequest
): Promise<User> => {

  const response = await api.post<User>(
    "/admin/students",
    data
  );

  return response.data;
};


// Update student details

export const updateStudent = async (
  id: number,
  data: UpdateStudentRequest
): Promise<User> => {

  const response = await api.put<User>(
    `/admin/students/${id}`,
    data
  );

  return response.data;
};


// Get all users

export const getAllUsers =
  async (): Promise<User[]> => {

    const response = await api.get<User[]>(
      "/admin/users"
    );

    return response.data;
  };


// Update user role

export const updateUserRole = async (
  userId: number,
  role: Role
): Promise<User> => {

  const response = await api.patch<User>(
    `/admin/users/${userId}/role`,
    { role }
  );

  return response.data;
};