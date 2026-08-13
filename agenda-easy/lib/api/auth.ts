import axios from "axios";
import { ApiError } from "./client";
import type { User, ApiErrorResponse } from "@/types/api";

import type {
  LoginSchema,
  RegisterSchema,
} from "@/lib/validations/auth.schema";

const internalClient = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

function toApiError(error: unknown, fallbackMessage: string): ApiError {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const statusCode = error.response?.status ?? null;
    const message = error.response?.data?.message ?? fallbackMessage;
    return new ApiError(message, statusCode);
  }
  return new ApiError(fallbackMessage, null);
}

export async function loginAdmin(input: LoginSchema): Promise<User> {
  try {
    const { data } = await internalClient.post<{ user: User }>(
      "/auth/login",
      input,
    );
    return data.user;
  } catch (error) {
    throw toApiError(error, "Não foi possível fazer login.");
  }
}

export async function registerAdmin(input: RegisterSchema): Promise<User> {
  try {
    const { data } = await internalClient.post<{ user: User }>(
      "/auth/register",
      input,
    );
    return data.user;
  } catch (error) {
    throw toApiError(error, "Não foi possível criar a conta.");
  }
}

export async function logoutAdmin(): Promise<void> {
  try {
    await internalClient.post("/auth/logout");
  } catch (error) {
    throw toApiError(error, "Não foi possível encerrar a sessão.");
  }
}
