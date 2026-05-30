import { createContext, useContext, useEffect, useState } from 'react';
import { getCurrentUser, loginUser as loginRequest, registerUser as registerRequest } from '../services/authService';

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bootstrapAuth = async () => {
      const token = localStorage.getItem('sgim_token');
      const storedUser = localStorage.getItem('sgim_user');

      if (!token || !storedUser) {
        setLoading(false);
        return;
      }

      try {
        const response = await getCurrentUser();
        setUser(response.data.user);
      } catch (error) {
        localStorage.removeItem('sgim_token');
        localStorage.removeItem('sgim_user');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    bootstrapAuth();
  }, []);

  const login = async (payload) => {
    const response = await loginRequest(payload);
    localStorage.setItem('sgim_token', response.data.token);
    localStorage.setItem('sgim_user', JSON.stringify(response.data.user));
    setUser(response.data.user);
    return response.data;
  };

  const register = async (payload) => {
    const response = await registerRequest(payload);
    localStorage.setItem('sgim_token', response.data.token);
    localStorage.setItem('sgim_user', JSON.stringify(response.data.user));
    setUser(response.data.user);
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem('sgim_token');
    localStorage.removeItem('sgim_user');
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>;
};

const useAuth = () => useContext(AuthContext);

export { AuthProvider, useAuth };