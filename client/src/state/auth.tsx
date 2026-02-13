import * as React from "react";

type User = {
  name: string;
  farmName: string;
  location: string;
};

type AuthState = {
  isAuthed: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = React.createContext<AuthState | null>(null);

export function AuthProvider(props: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null);

  const login = React.useCallback(async (email: string, password: string) => {
    await new Promise((r) => setTimeout(r, 450));

    if (!email.trim() || !password.trim()) {
      throw new Error("Please enter your email and password.");
    }

    setUser({
      name: "Vikas Kannan",
      farmName: "Sunrise Agro Hub",
      location: "Karnataka, India",
    });
  }, []);

  const logout = React.useCallback(() => {
    setUser(null);
  }, []);

  const value = React.useMemo<AuthState>(
    () => ({ isAuthed: Boolean(user), user, login, logout }),
    [user, login, logout],
  );

  return <AuthContext.Provider value={value}>{props.children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
