import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export const DEFAULT_USER = {
  id: "clipify-creator",
  email: "creator@clipify.app",
  name: "Clipify Creator",
  emailVerified: true,
  image: null,
  is_admin: true,
  createdAt: new Date(),
  updatedAt: new Date(),
};

export const DEFAULT_SESSION = {
  id: "session-active",
  userId: "clipify-creator",
  expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
  token: "clipify-token",
  createdAt: new Date(),
  updatedAt: new Date(),
  ipAddress: null,
  userAgent: null,
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function getServerSession(): Promise<any> {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (session?.user) return session;
  } catch {
    // Database or auth check unreachable, fallback to default user
  }

  return {
    user: DEFAULT_USER,
    session: DEFAULT_SESSION,
  };
}
