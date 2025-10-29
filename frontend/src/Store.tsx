"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import Cookies from "js-cookie";
import { http } from "@/core/http-client";

type User = {
  id: number;
  email: string;
  name: string;
  role?: "user" | "admin";
};

type AuthContextType = {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  // Vérifie si un token existe déjà
  useEffect(() => {
    const token = Cookies.get("token");
    if (token) {
      http.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      http.get("/me").then((res) => setUser(res.data.user)).catch(() => logout());
    }
  }, []);

  const login = async (email: string, password: string) => {
    const { data } = await http.post("/login", { email, password });
    Cookies.set("token", data.token);
    http.defaults.headers.common["Authorization"] = `Bearer ${data.token}`;
    setUser(data.user);
  };

  const logout = () => {
    Cookies.remove("token");
    delete http.defaults.headers.common["Authorization"];
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
};
