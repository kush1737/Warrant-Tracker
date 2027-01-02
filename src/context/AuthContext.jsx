import { createContext, useContext, useState } from "react";
import axios from "axios";

const AuthContext = createContext(null);
const API_URL = import.meta.env.VITE_API_URL;
// http://localhost:5000/api/auth

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("bv_user");
    return saved ? JSON.parse(saved) : null;
  });

  const save = (token, user) => {
    localStorage.setItem("bv_token", token);
    localStorage.setItem("bv_user", JSON.stringify(user));
    setUser(user);
  };

  const login = async (email, password) => {
    const res = await axios.post(`${import.meta.env.VITE_API_URL}/login`, { email, password });
    save(res.data.token, res.data.user);
  };

  const signup = async (name, email, password) => {
    const res = await axios.post(`${import.meta.env.VITE_API_URL}/signup`, { name, email, password });
    save(res.data.token, res.data.user);
  };

  const logout = () => {
    localStorage.removeItem("bv_token");
    localStorage.removeItem("bv_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);