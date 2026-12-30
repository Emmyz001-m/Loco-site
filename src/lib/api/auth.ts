import { api } from "./client";
import type { User } from "./types";
export const authApi = {
  register: (body: { name: string; email: string; password: string }) =>
    api<{ registered: true }>("/auth/register", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  verifyEmail: (body: { email: string; otp: string }) =>
    api<{ verified: true }>("/auth/verify-email", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  resendVerification: (email: string) =>
    api<{ sent: true }>("/auth/resend-verification", {
      method: "POST",
      body: JSON.stringify({ email }),
    }),
  login: (body: { email: string; password: string }) =>
    api<User>("/auth/login", { method: "POST", body: JSON.stringify(body) }),
  me: () => api<User>("/auth/me"),
  logout: () => api<{ loggedOut: true }>("/auth/session", { method: "DELETE" }),
  updateProfile: (body: { name?: string; phone?: string }) =>
    api<User>("/auth/me", { method: "PATCH", body: JSON.stringify(body) }),
};
