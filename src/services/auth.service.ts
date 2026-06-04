import type { User } from "@/types";
import { AUTH } from "@/constants";
import { mockUser } from "@/mocks/data";

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface LoginResult {
  ok: boolean;
  user?: User;
}

/** Mock authentication against local constants. No backend involved. */
export function authenticate(credentials: LoginCredentials): LoginResult {
  const valid =
    credentials.username === AUTH.username &&
    credentials.password === AUTH.password;
  return valid ? { ok: true, user: mockUser } : { ok: false };
}

export function persistSession(user: User): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(AUTH.storageKey, JSON.stringify(user));
  // Cookie mirror so the middleware can guard /dashboard.
  document.cookie = `${AUTH.cookieKey}=${user.id}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`;
}

export function clearSession(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(AUTH.storageKey);
  document.cookie = `${AUTH.cookieKey}=; path=/; max-age=0; SameSite=Lax`;
}

export function readSession(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(AUTH.storageKey);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}
