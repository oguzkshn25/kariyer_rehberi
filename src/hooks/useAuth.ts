import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { LOGIN_PATH } from "@/const";
import { auth } from "@/lib/firebase";
import {
  onAuthStateChanged,
  signOut,
  type User as FirebaseUser,
} from "firebase/auth";

type UseAuthOptions = {
  redirectOnUnauthenticated?: boolean;
  redirectPath?: string;
};

export function useAuth(options?: UseAuthOptions) {
  const { redirectOnUnauthenticated = false, redirectPath = LOGIN_PATH } =
    options ?? {};

  const navigate = useNavigate();

  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(
    auth.currentUser,
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (nextUser) => {
        setFirebaseUser(nextUser);
        setIsLoading(false);
      },
      (authError) => {
        setError(authError);
        setIsLoading(false);
      },
    );

    return unsubscribe;
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth);
    navigate(redirectPath);
  }, [navigate, redirectPath]);

  useEffect(() => {
    if (redirectOnUnauthenticated && !isLoading && !firebaseUser) {
      const currentPath = window.location.pathname;
      if (currentPath !== redirectPath) {
        navigate(redirectPath);
      }
    }
  }, [redirectOnUnauthenticated, isLoading, firebaseUser, navigate, redirectPath]);

  const user = useMemo(() => {
    if (!firebaseUser) return null;
    return {
      id: 0,
      unionId: firebaseUser.uid,
      name: firebaseUser.displayName ?? "",
      email: firebaseUser.email ?? "",
      avatar: firebaseUser.photoURL ?? "",
      role: "user",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignInAt: new Date(),
    };
  }, [firebaseUser]);

  return useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      isLoading,
      error,
      logout,
      refresh: async () => undefined,
    }),
    [user, isLoading, error, logout],
  );
}
