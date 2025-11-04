import { useState } from 'react';
import { loginByCode } from '../services/apiService';

export const useTokenLogin = () => {
  const [token, setToken] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async navigate => {
    if (!token.trim()) {
      setError('Por favor, ingrese su código único.');
      return;
    }

    setLoading(true);
    setError('');

    const response = await loginByCode(token);

    setLoading(false);

    if (!response.success) {
      setError(response.message || 'Error al iniciar sesión');
      return;
    }

    // Guardamos en localStorage
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(response.user));

    // Redirigir
    navigate('/dashboard');
  };

  return {
    // Estado
    token,
    error,
    loading,

    // Setters
    setToken,
    setError,

    // Acciones
    handleLogin,
  };
};
