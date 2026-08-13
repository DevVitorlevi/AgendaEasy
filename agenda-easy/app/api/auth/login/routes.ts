import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import type { LoginResponse, ApiErrorResponse } from "@/types/api";
import { AUTH_COOKIE_NAME, AUTH_COOKIE_MAX_AGE } from "@/lib/constants";

export async function POST(request: NextRequest) {
  const body = await request.json();

  try {
    const { data } = await axios.post<LoginResponse>(
      `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
      body,
    );

    const response = NextResponse.json({ user: data.user });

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
        error.response?.data?.message ?? "Não foi possível fazer login.";
      return NextResponse.json({ message }, { status });
    }
    return NextResponse.json(
      { message: "Não foi possível fazer login." },
      { status: 500 },
    );
  }
}
