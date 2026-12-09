import type { User } from "../types/campus-event";
import { api } from "./client";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export async function register(payload: RegisterPayload): Promise<User> {
  const response = await api.post<{ user?: User } & Partial<User>>(
    "/auth/register",
    payload
  );
  if (response.data.user) {
    return response.data.user;
  }
  return response.data as User;
}

export async function login(payload: LoginPayload): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>("/auth/login", payload);
  return response.data;
}

export async function getCurrentUser(): Promise<User> {
  const response = await api.get<{ user?: User } & Partial<User>>("/auth/me");
  if (response.data.user) {
    return response.data.user;
  }
  return response.data as User;
}