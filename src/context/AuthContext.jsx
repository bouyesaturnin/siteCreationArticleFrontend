import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const token = localStorage.getItem('access_token');
      if (token) {
        // Si un jeton existe, on considère l'utilisateur comme connecté
        setUser({ loggedIn: true });
      }
    } catch (e) {
      console.error("Erreur d'accès au localStorage", e);
    }
    setLoading(false);
  }, []);

  const login = (tokens) => {
    try {
      localStorage.setItem('access_token', tokens.access);
      localStorage.setItem('refresh_token', tokens.refresh);
      setUser({ loggedIn: true });
    } catch (e) {
      console.error("Erreur lors de la sauvegarde du token", e);
    }
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};