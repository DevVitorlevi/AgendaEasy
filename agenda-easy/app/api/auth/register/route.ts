import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import type { LoginResponse, ApiErrorResponse } from "@/types/api";
import { AUTH_COOKIE_NAME, AUTH_COOKIE_MAX_AGE } from "@/lib/constants";
import { getServerApiUrl } from "@/lib/api/server";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const apiUrl = getServerApiUrl();

  try {
    const { data } = await axios.post<LoginResponse>(
      `${apiUrl}/auth/register`,
      body,
    );

    const response = NextResponse.json({ user: data.user }, { status: 201 });

    response.cookies.set(AUTH_COOKIE_NAME, data.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: AUTH_COOKIE_MAX_AGE,
    });

    return response;
  } catch (error) {
    if (axios.isAxiosError<ApiErrorResponse>(error)) {
      const status = error.response?.status ?? 500;
      const message =
        error.response?.data?.message ?? "Não foi possível criar a conta.";
      return NextResponse.json({ message }, { status });
    }
    return NextResponse.json(
      { message: "Não foi possível criar a conta." },
      { status: 500 },
    );
  }
}
