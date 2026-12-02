import { ApiError } from "./client";
import type { ApiErrorResponse } from "@/types/api";

const DEFAULT_REVALIDATE_SECONDS = 30;

export function getServerApiUrl(): string {
  const url = process.env.API_URL;

  if (!url) {
    throw new Error(
      "API_URL não está definida. Copie .env.example para .env.local e preencha.",
    );
  }

  return url.replace(/\/+$/, "");
}

interface ServerFetchOptions {
  revalidate?: number | false;
  tags?: string[];
}

function isApiErrorResponse(value: unknown): value is ApiErrorResponse {
  return (
    typeof value === "object" &&
    value !== null &&
    "message" in value &&
    typeof value.message === "string"
  );
}

export async function serverFetch<T>(
  path: string,
  options: ServerFetchOptions = {},
): Promise<T> {
  const { revalidate = DEFAULT_REVALIDATE_SECONDS, tags } = options;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  let response: Response;

  try {
    response = await fetch(`${getServerApiUrl()}${normalizedPath}`, {
      headers: { Accept: "application/json" },
      next: { revalidate, tags },
    });
  } catch {
    throw new ApiError(
      "Não foi possível conectar ao servidor. Tente novamente.",
      null,
    );
  }

  if (!response.ok) {
    let message = "Não foi possível carregar os dados. Tente novamente.";

    try {
      const payload: unknown = await response.json();
      if (isApiErrorResponse(payload)) {
        message = payload.message;
      }
    } catch {}

    throw new ApiError(message, response.status);
  }

  return (await response.json()) as T;
}
