import { NextRequest, NextResponse } from "next/server";
import { AUTH_COOKIE_NAME } from "@/lib/constants";
import { getServerApiUrl } from "@/lib/api/server";

export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ path: string[] }>;
}

const ALLOWED_RESOURCES = new Set(["services", "schedules", "reservations"]);
const METHODS_WITH_BODY = new Set(["POST", "PUT"]);
const SENSITIVE_KEYS = new Set(["senha"]);
const SESSION_EXPIRED_MESSAGE = "Sua sessão expirou. Entre novamente.";

function stripSensitive(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(stripSensitive);
  }

  if (typeof value === "object" && value !== null) {
    const entries = Object.entries(value as Record<string, unknown>)
      .filter(([key]) => !SENSITIVE_KEYS.has(key))
      .map(([key, nested]) => [key, stripSensitive(nested)] as const);
    return Object.fromEntries(entries);
  }

  return value;
}

function extractMessage(payload: unknown): string | null {
  if (
    typeof payload === "object" &&
    payload !== null &&
    "message" in payload &&
    typeof payload.message === "string"
  ) {
    return payload.message;
  }
  return null;
}

function sessionExpiredResponse(): NextResponse {
  const response = NextResponse.json(
    { code: "SESSION_EXPIRED", message: SESSION_EXPIRED_MESSAGE },
    { status: 401 },
  );
  response.cookies.delete(AUTH_COOKIE_NAME);
  return response;
}

function buildUpstreamPath(segments: string[]): string | null {
  if (segments.length === 0) return null;
  if (!ALLOWED_RESOURCES.has(segments[0])) return null;
  if (segments.some((segment) => segment === "." || segment === "..")) {
    return null;
  }
  return segments.map(encodeURIComponent).join("/");
}

async function handle(
  request: NextRequest,
  context: RouteContext,
): Promise<NextResponse> {
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return sessionExpiredResponse();
  }

  const { path } = await context.params;
  const upstreamPath = buildUpstreamPath(path);

  if (!upstreamPath) {
    return NextResponse.json(
      { message: "Recurso não encontrado." },
      { status: 404 },
    );
  }

  const headers: Record<string, string> = {
    Accept: "application/json",
    Authorization: `Bearer ${token}`,
  };

  let body: string | undefined;

  if (METHODS_WITH_BODY.has(request.method)) {
    const rawBody = await request.text();
    if (rawBody) {
      body = rawBody;
      headers["Content-Type"] = "application/json";
    }
  }

  const url = `${getServerApiUrl()}/${upstreamPath}${request.nextUrl.search}`;

  let upstream: Response;

  try {
    upstream = await fetch(url, {
      method: request.method,
      headers,
      body,
      cache: "no-store",
    });
  } catch {
    return NextResponse.json(
      { message: "Não foi possível conectar ao servidor. Tente novamente." },
      { status: 502 },
    );
  }

  const rawText = await upstream.text();

  if (!rawText) {
    return new NextResponse(null, { status: upstream.status });
  }

  let payload: unknown;

  try {
    payload = JSON.parse(rawText);
  } catch {
    return NextResponse.json(
      { message: "Resposta inesperada do servidor. Tente novamente." },
      { status: 502 },
    );
  }

  const isAuthStatus = upstream.status === 401 || upstream.status === 403;
  const message = extractMessage(payload);

  if (isAuthStatus && message && /token/i.test(message)) {
    return sessionExpiredResponse();
  }

  return NextResponse.json(stripSensitive(payload), {
    status: upstream.status,
  });
}

export const GET = handle;
export const POST = handle;
export const PUT = handle;
export const DELETE = handle;
