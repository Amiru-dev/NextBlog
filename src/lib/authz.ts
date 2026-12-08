import type { Session } from "next-auth";
import { auth } from "@/auth";

export type AuthenticatedSession = Session & {
  user: NonNullable<Session["user"]>;
};

export async function requireUser(): Promise<AuthenticatedSession> {
  const session = await auth();

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  return session as AuthenticatedSession;
}

export async function requireAdmin(): Promise<AuthenticatedSession> {
  const session = await requireUser();

  if (session.user.role !== "admin") {
    throw new Error("Forbidden");
  }

  return session;
}
