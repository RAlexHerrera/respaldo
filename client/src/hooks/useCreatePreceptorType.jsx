// src/hooks/useCreatePreceptorType.js
import { useState, useEffect } from 'react';
import { createPreceptorType } from '../services/apiService';

export const useCreatePreceptorType = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Limpiar mensajes después de 7 segundos
  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError('');
        setSuccess('');
      }, 7000);
      return () => clearTimeout(timer);
    }
  }, [error, success]);

  const handleSubmit = async e => {
    e.preventDefault();

    if (!name.trim()) {
      setError('Por favor, ingrese un nombre.');
      return;
    }

    const result = await createPreceptorType({ name, description });

    if (!result.success) {
      setError(result.message);
      return;
    }

    setSuccess(`Tipo de preceptor "${result.preceptorType.name}" creado correctamente.`);
    setError('');
    setName('');
    setDescription('');
  };

  return {
    name,
    setName,
    description,
    setDescription,
    error,
    success,
    handleSubmit,
  };
};
