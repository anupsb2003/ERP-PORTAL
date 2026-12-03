import api from "./api";

import type {
  AuthResponse,
  LoginRequest,
  SignupRequest,
  User,
} from "../types/auth";

export const signupUser = async (
  data: SignupRequest
) => {
  const response = await api.post(
    "/auth/signup",
    data
  );

  return response.data;
};

export const loginUser = async (
  data: LoginRequest,
  rememberMe = false
): Promise<AuthResponse> => {

  const response = await api.post<AuthResponse>(
    "/auth/login",
    data
  );

  const user = response.data;

  if (!user.token) {
    throw new Error("Authentication token missing.");
  }

  if (
    user.role !== "ADMIN" &&
    user.role !== "STUDENT"
  ) {
    throw new Error("Invalid user role.");
  }

  logoutUser();

  const storage = rememberMe
    ? localStorage
    : sessionStorage;

  storage.setItem("token", user.token);

  return user;
};

export const getToken = (): string | null => {
  return (
    localStorage.getItem("token") ||
    sessionStorage.getItem("token")
  );
};

export const getCurrentUser =
  async (): Promise<User> => {

    const response = await api.get<User>(
      "/auth/me"
    );

    return response.data;
  };

export const isAuthenticated = (): boolean => {
  return Boolean(getToken());
};

export const logoutUser = (): void => {
  localStorage.removeItem("token");
  sessionStorage.removeItem("token");
};