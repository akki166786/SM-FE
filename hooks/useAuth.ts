import { useCallback, useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterCredentials {
  email: string;
  username: string;
  password: string;
}

export function useAuth() {
  const {
    user,
    token,
    isLoading,
    error,
    setUser,
    setToken,
    setLoading,
    setError,
    logout,
  } = useAuthStore();

  const register = useCallback(
    async (credentials: RegisterCredentials) => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.post(`${API_URL}/api/auth/register`, credentials);
        setToken(response.data.data.token);
        setUser(response.data.data.user);
        return response.data.data;
      } catch (err) {
        const errorMessage =
          axios.isAxiosError(err) && err.response?.data?.error
            ? err.response.data.error
            : 'Registration failed';
        setError(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [setLoading, setError, setToken, setUser]
  );

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.post(`${API_URL}/api/auth/login`, credentials);
        setToken(response.data.data.token);
        setUser(response.data.data.user);
        return response.data.data;
      } catch (err) {
        const errorMessage =
          axios.isAxiosError(err) && err.response?.data?.error
            ? err.response.data.error
            : 'Login failed';
        setError(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [setLoading, setError, setToken, setUser]
  );

  const verifyToken = useCallback(async () => {
    if (!token) return;
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/auth/verify`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(response.data.data.user);
    } catch (err) {
      logout();
    } finally {
      setLoading(false);
    }
  }, [token, setLoading, setUser, logout]);

  useEffect(() => {
    verifyToken();
  }, []);

  return {
    user,
    token,
    isLoading,
    error,
    register,
    login,
    logout,
  };
}
