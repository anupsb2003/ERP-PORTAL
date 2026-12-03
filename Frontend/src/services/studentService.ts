import api from "./api";
import type { User } from "../types/auth";

export const getStudentProfile =
  async (): Promise<User> => {

    const response = await api.get<User>(
      "/student/profile"
    );

    return response.data;
  };