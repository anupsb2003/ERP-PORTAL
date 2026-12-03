export type Role = "ADMIN" | "STUDENT";

export interface User {
  id: number;
  fullName: string;
  email: string;
  role: Role;
}

export interface AuthResponse extends User {
  message: string;
  token: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  fullName: string;
  email: string;
  password: string;
}

export interface AdminStats {
  message: string;
  totalStudents: number;
  totalAdmins: number;
}
export interface CreateStudentRequest {
  fullName: string;
  email: string;
  password: string;
}

export interface UpdateStudentRequest {
  fullName: string;
  email: string;
}