import React, { createContext, useState, useEffect } from "react";
import { loginRequest, saveToken, getToken, removeToken } from "../api/authService";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [token, setToken] = useState(() => getToken() || "");
  const [domain, setDomain] = useState(() => localStorage.getItem("domain") || "https://hiring-dev.internal.kloudspot.com");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
 
    localStorage.setItem("domain", domain || "");
  }, [domain]);

  function setJwtAndPersist(t) {
    if (t) {
      saveToken(t);
      setToken(t);
    } else {
      removeToken();
      setToken("");
    }
  }

  async function login(credentials) {
   
    setLoading(true);
    try {
      const res = await loginRequest(domain, credentials);
      if (!res.ok) {
        
        setLoading(false);
        return { ok: false, ...res };
      }
      const tokenFromServer = res.data && (res.data.token || res.data.accessToken || (res.data.data && res.data.data.token));
      if (tokenFromServer) {
        setJwtAndPersist(tokenFromServer);
        setLoading(false);
        return { ok: true, data: res.data };
      }
      setLoading(false);
      return { ok: false, status: res.status, data: res.data, error: "No token in response" };
    } catch (err) {
      setLoading(false);
      return { ok: false, status: 0, error: err.message };
    }
  }

  function logout() {
    setJwtAndPersist(null);
    
  }

  return (
    <AuthContext.Provider value={{ token, domain, setDomain, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
