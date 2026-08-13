import axios, { AxiosError, AxiosInstance } from "axios";

export class ApiError extends Error {
  readonly statusCode: number | null;

  constructor(message: string, statusCode: number | null) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
  }
}

interface ApiErrorPayload {
  message?: string;
}

export function createApiClient(token?: string): AxiosInstance {
  const instance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    headers: {
      "Content-Type": "application/json",
    },
  });

  instance.interceptors.request.use((config) => {
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  instance.interceptors.response.use(
    (response) => response,
    (error: AxiosError<ApiErrorPayload>) => {
      const statusCode = error.response?.status ?? null;
      const message =
        error.response?.data?.message ??
        "Não foi possível completar a solicitação. Tente novamente.";

      return Promise.reject(new ApiError(message, statusCode));
    },
  );

  return instance;
}

export const apiClient = createApiClient();
