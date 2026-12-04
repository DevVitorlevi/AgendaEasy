import axios, { AxiosError } from "axios";
import { ApiError } from "./client";
import { useAuthStore } from "@/store/auth-store";

interface BackendErrorPayload {
  message?: string;
  code?: string;
}

type SessionExpiredHandler = () => void;

const FALLBACK_MESSAGE =
  "Não foi possível completar a solicitação. Tente novamente.";

let sessionExpiredHandler: SessionExpiredHandler | null = null;

export function setSessionExpiredHandler(
  handler: SessionExpiredHandler | null,
): void {
  sessionExpiredHandler = handler;
}

function handleSessionExpired(): void {
  useAuthStore.getState().clear();

  if (sessionExpiredHandler) {
    sessionExpiredHandler();
    return;
  }

  if (typeof window !== "undefined") {
    const { pathname, search } = window.location;
    const redirectTo = encodeURIComponent(`${pathname}${search}`);
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign(`/login?redirectTo=${redirectTo}`);
  }
}

export const backendClient = axios.create({
  baseURL: "/api/backend",
  headers: {
    "Content-Type": "application/json",
  },
});

backendClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<BackendErrorPayload>) => {
    const statusCode = error.response?.status ?? null;
    const payload = error.response?.data;

    if (statusCode === 401 && payload?.code === "SESSION_EXPIRED") {
      handleSessionExpired();
    }

    return Promise.reject(
      new ApiError(payload?.message ?? FALLBACK_MESSAGE, statusCode),
    );
  },
);
