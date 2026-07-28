import type { Session } from "next-auth";

import { auth } from "@/auth";

export function getAdminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminEmail(email: string | null | undefined): boolean {
  if (!email) {
    return false;
  }

  return getAdminEmails().includes(email.trim().toLowerCase());
}

type AdminAccess =
  | {
      session: Session;
    }
  | Response;

export async function requireAdminApiAccess(): Promise<AdminAccess> {
  const session = await auth();
  const email = session?.user?.email;

  if (!email) {
    return Response.json(
      { message: "Anda harus login untuk mengakses API admin." },
      { status: 401 }
    );
  }

  if (!isAdminEmail(email)) {
    return Response.json(
      { message: "Akun Anda tidak memiliki akses sebagai admin." },
      { status: 403 }
    );
  }

  return { session };
}
