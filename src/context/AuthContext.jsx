// Authentication context for user management
import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('filmledger_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        localStorage.removeItem('filmledger_user');
      }
    }
    setLoading(false);
  }, []);

  const login = (userData) => {
    const userWithTimestamp = { ...userData, loginTime: new Date().toISOString() };
    localStorage.setItem('filmledger_user', JSON.stringify(userWithTimestamp));
    setUser(userWithTimestamp);
  };

  const logout = () => {
    localStorage.removeItem('filmledger_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
