"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

type AccountType = "candidate" | "recruiter";

interface User {
  id: number;
  name: string;
  full_name?: string;
  email: string;
  account_type?: AccountType;
}

interface AuthContextValue {
  user: User | null;

  // Access token
  token: string | null;

  // Refresh token
  refreshToken: string | null;

  accountType: AccountType | null;

  isLoading: boolean;

  login: (
    token: string,
    refreshToken: string,
    accountType: AccountType,
    user: User
  ) => void;

  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(
  undefined
);

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);

  // Access token
  const [token, setToken] = useState<string | null>(null);

  // Refresh token
  const [refreshToken, setRefreshToken] =
    useState<string | null>(null);

  const [accountType, setAccountType] =
    useState<AccountType | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  // Restore authentication when page refreshes
  useEffect(() => {
    const storedToken = localStorage.getItem("token");

    const storedRefreshToken =
      localStorage.getItem("refresh_token");

    const storedType =
      localStorage.getItem(
        "account_type"
      ) as AccountType | null;

    const storedUser =
      localStorage.getItem("user");

    if (storedToken) {
      setToken(storedToken);
    }

    if (storedRefreshToken) {
      setRefreshToken(storedRefreshToken);
    }

    if (storedType) {
      setAccountType(storedType);
    }

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("user");
      }
    }

    setIsLoading(false);
  }, []);

  // Keep context state aligned when the API wrapper refreshes the access token.
  useEffect(() => {
    const handleTokenRefresh = (event: Event) => {
      const { accessToken } = (event as CustomEvent<{ accessToken: string }>).detail;
      setToken(accessToken);
    };

    window.addEventListener("auth:token-refreshed", handleTokenRefresh);
    return () => window.removeEventListener("auth:token-refreshed", handleTokenRefresh);
  }, []);

  // Login
  const login = (
    newToken: string,
    newRefreshToken: string,
    newAccountType: AccountType,
    newUser: User
  ) => {
    // Save access token
    localStorage.setItem(
      "token",
      newToken
    );

    // Save refresh token
    localStorage.setItem(
      "refresh_token",
      newRefreshToken
    );

    // Save account type
    localStorage.setItem(
      "account_type",
      newAccountType
    );

    // Save user
    localStorage.setItem(
      "user",
      JSON.stringify(newUser)
    );

    // Update React state
    setToken(newToken);
    setRefreshToken(newRefreshToken);
    setAccountType(newAccountType);
    setUser(newUser);
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("account_type");
    localStorage.removeItem("user");

    setToken(null);
    setRefreshToken(null);
    setAccountType(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        refreshToken,
        accountType,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return ctx;
}
