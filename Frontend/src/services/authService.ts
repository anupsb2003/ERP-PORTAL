import api from "./api";

interface SignupRequest {
  fullName: string;
  email: string;
  password: string;
}

interface LoginRequest {
  email: string;
  password: string;
}

// Signup
export const signupUser = async (data: SignupRequest) => {
  const response = await api.post("/auth/signup", data);
  return response.data;
};

// Login
export const loginUser = async (
  data: LoginRequest,
  rememberMe = false
) => {
  const response = await api.post("/auth/login", data);

  const token = response.data.token;

  if (!token || typeof token !== "string") {
    throw new Error("Authentication token is missing.");
  }

  // Remove previous tokens
  localStorage.removeItem("token");
  sessionStorage.removeItem("token");

  // Store JWT token
  if (rememberMe) {
    localStorage.setItem("token", token);
  } else {
    sessionStorage.setItem("token", token);
  }

  return response.data;
};

// Get JWT token
export const getToken = (): string | null => {
  return (
    localStorage.getItem("token") ||
    sessionStorage.getItem("token")
  );
};

// Get current logged-in user
export const getCurrentUser = async () => {
  const response = await api.get("/auth/me");
  return response.data;
};

// Check authentication
export const isAuthenticated = (): boolean => {
  return Boolean(getToken());
};

// Logout
export const logoutUser = (): void => {
  localStorage.removeItem("token");
  sessionStorage.removeItem("token");
};