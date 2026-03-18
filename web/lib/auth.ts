import { api, setTokens, clearTokens } from "./api";

export type UserMe = {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  role: "ADMIN" | "TEACHER" | "PARENT" | "STUDENT";
};

export async function login(username: string, password: string) {
  const res = await api.post("/auth/token/", { username, password });
  setTokens(res.data.access, res.data.refresh);
}

export async function me(): Promise<UserMe> {
  const res = await api.get("/users/me/");
  return res.data as UserMe;
}

export async function logout() {
  clearTokens();
}

export function roleToPath(role: UserMe["role"]) {
  switch (role) {
    case "ADMIN":
      return "/admin/dashboard";
    case "TEACHER":
      return "/teacher/dashboard";
    case "PARENT":
      return "/parent/dashboard";
    case "STUDENT":
      return "/student/dashboard";
    default:
      return "/";
  }
}

