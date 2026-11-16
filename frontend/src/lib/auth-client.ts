import { createAuthClient } from "better-auth/react";
import { useSyncExternalStore } from "react";

export const authClient = createAuthClient();

export const { signIn, signOut, signUp, requestPasswordReset, resetPassword } = authClient;

const subscribeToHydration = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export const DEFAULT_CLIENT_SESSION = {
  user: {
    id: "clipify-creator",
    name: "Clipify Creator",
    email: "creator@clipify.app",
    emailVerified: true,
    image: null,
    is_admin: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  session: {
    id: "session-active",
    userId: "clipify-creator",
    expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
    token: "clipify-token",
    createdAt: new Date(),
    updatedAt: new Date(),
    ipAddress: null,
    userAgent: null,
  },
};

export function useSession(...args: Parameters<typeof authClient.useSession>) {
  const session = authClient.useSession(...args);
  const hydrated = useSyncExternalStore(subscribeToHydration, clientSnapshot, serverSnapshot);

  // If already authenticated by real session, use it
  if (session?.data?.user) {
    return hydrated ? session : { ...session, data: null, isPending: true };
  }

  // Otherwise fallback to default session so sign-in is never required to make clips!
  const resolvedSession = {
    ...session,
    data: DEFAULT_CLIENT_SESSION,
    isPending: false,
  };

  return hydrated ? resolvedSession : { ...resolvedSession, data: null, isPending: true };
}
