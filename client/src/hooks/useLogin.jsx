import { useState } from 'react';
import { login } from '../services/apiService';

export const useLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async navigate => {
    if (!email || !password) {
      setError('Por favor, complete todos los campos.');
      return;
    }

    setLoading(true);
    setError('');

    const result = await login(email, password);

    setLoading(false);

    if (!result.success) {
      setError(result.message || 'Error al iniciar sesión');
      return;
    }

    // Guardar token y redirigir
    localStorage.setItem('token', result.token);
    localStorage.setItem('user', JSON.stringify(result.user));
    navigate('/dashboard');
  };

  return {
    // Estado
    email,
    password,
    error,
    loading,

    // Setters
    setEmail,
    setPassword,
    setError,

    // Acciones
    handleLogin,
  };
};
