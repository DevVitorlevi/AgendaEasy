import "server-only";

import { cookies } from "next/headers";

import { AUTH_COOKIE_NAME } from "@/lib/constants";

export async function hasSession(): Promise<boolean> {
  const store = await cookies();
  return Boolean(store.get(AUTH_COOKIE_NAME)?.value);
}
