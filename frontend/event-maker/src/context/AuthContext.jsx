import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("authData");
    if (stored) {
      setAuth(JSON.parse(stored));
      setIsAuthenticated(true);
    }
  }, []);

  const login = (data) => {
    localStorage.setItem("authData", JSON.stringify(data));
    setAuth(data);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem("authData");
    setAuth(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
