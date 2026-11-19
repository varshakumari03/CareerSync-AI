
import { createContext, useContext, useState } from "react";
import { api } from "../api";
import React from "react";

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("careersync_user") || "null"
      );
    } catch {
      return null;
    }
  });

  async function login(email, password) {
    const { data } = await api.post("/auth/login", {
      email,
      password
    });

    localStorage.setItem("careersync_token", data.token);
    localStorage.setItem("careersync_user", JSON.stringify(data.user));

    setUser(data.user);
  }

  async function register(name, email, password) {
    const { data } = await api.post("/auth/register", {
      name,
      email,
      password
    });

    localStorage.setItem("careersync_token", data.token);
    localStorage.setItem("careersync_user", JSON.stringify(data.user));

    setUser(data.user);
  }

  function logout() {
    localStorage.removeItem("careersync_token");
    localStorage.removeItem("careersync_user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
