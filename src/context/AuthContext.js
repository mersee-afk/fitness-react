import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // simple persistence in localStorage for demo
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem("fitness_user");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) localStorage.setItem("fitness_user", JSON.stringify(user));
    else localStorage.removeItem("fitness_user");
  }, [user]);

  const login = async (email, password) => {
    // Fake login: accepts any non-empty email/password. In real app call API.
    if (!email || !password) {
      throw new Error("Email and password are required.");
    }
    // fake delay
    await new Promise((r) => setTimeout(r, 400));
    const fakeUser = { id: Date.now(), email, name: email.split("@")[0] || "User" };
    setUser(fakeUser);
    return fakeUser;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}