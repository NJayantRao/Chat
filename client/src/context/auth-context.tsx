import { createContext, useContext } from "react";
import { authClient } from "../../utils/auth-client";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  image?: string | null;
}

export interface AuthContextType {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<string | null>;
  signUp: (
    name: string,
    email: string,
    password: string,
  ) => Promise<string | null>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used within AuthProvider");
  }
  return context;
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { data, error, isPending } = authClient.useSession();

  const user: AuthUser | null = data?.user
    ? {
        id: data?.user?.id,
        name: data?.user?.name,
        email: data?.user?.email,
        image: data?.user?.image,
      }
    : null;

  const isLoading = isPending;

  const token = data?.session?.token ?? null;
  const signIn = async (
    email: string,
    password: string,
  ): Promise<string | null> => {
    try {
      const { data, error } = await authClient.signIn.email({
        email,
        password,
      });

      if (error) {
        return error.message ?? "Sign In Failed!";
      }
      return null;
    } catch (error: any) {
      return error.message ?? "Sign In Failed!";
    }
  };

  const signUp = async (
    name: string,
    email: string,
    password: string,
  ): Promise<string | null> => {
    try {
      const { data, error } = await authClient.signUp.email({
        name,
        email,
        password,
      });

      if (error) {
        return error.message ?? "Sign up Failed!";
      }
      return null;
    } catch (error: any) {
      return error.message ?? "Sign up Failed!";
    }
  };

  const signOut = async (): Promise<void> => {
    try {
      await authClient.signOut();
    } catch (error: any) {
      console.log(error);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, token, isLoading, signIn, signUp, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}
