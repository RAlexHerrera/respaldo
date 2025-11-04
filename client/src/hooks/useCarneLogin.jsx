// src/hooks/useCarneLogin.js
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUserbyCode } from '../services/apiService';
export const useCarneLogin = () => {
  const [carnet, setCarnet] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = e => {
    const value = e.target.value;

    // Solo permitir números y máximo 7 dígitos
    if (/^\d{0,7}$/.test(value)) {
      setCarnet(value);

      // Submit automático si quieres (opcional)
      // if (value.length === 7) {
      //   handleSubmit();
      // }
    }
  };

  const handleSubmit = async e => {
    if (e) e.preventDefault();

    if (carnet.length !== 7) {
      setError('El carné debe tener exactamente 7 dígitos.');
      return;
    }

    const result = await createUserbyCode(carnet);

    if (!result.success) {
      setError(result.message || 'Error al iniciar sesión.');
      return;
    }

    // Guardar token y redirigir
    localStorage.setItem('token', result.data.token);
    setError('');
    navigate('/dashboard');
  };

  return {
    carnet,
    error,
    handleChange,
    handleSubmit,
  };
};
