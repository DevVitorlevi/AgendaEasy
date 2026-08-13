import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { jwtDecode } from "jwt-decode";
import { AUTH_COOKIE_NAME } from "@/lib/constants";
import type { User } from "@/types/api";

interface JwtPayload {
  id: number;
  nome: string;
  tipo: User["tipo"];
}

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return NextResponse.json({ user: null }, { status: 200 });
  }

  try {
    const payload = jwtDecode<JwtPayload>(token);
    const user: Pick<User, "id" | "nome" | "tipo"> = {
      id: payload.id,
      nome: payload.nome,
      tipo: payload.tipo,
    };
    return NextResponse.json({ user });
  } catch {
    return NextResponse.json({ user: null }, { status: 200 });
  }
}
