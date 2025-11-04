// src/hooks/useLoginByCode.js
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPreceptorTypesSelect, loginByCode } from '../services/apiService';

export const useLoginByCode = () => {
  const navigate = useNavigate();

  const [code, setCode] = useState('');
  const [preceptorTypeId, setPreceptorTypeId] = useState('');
  const [preceptorTypes, setPreceptorTypes] = useState([]);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Cargar tipos de preceptor
  useEffect(() => {
    const fetchPreceptorTypes = async () => {
      const typesRes = await getPreceptorTypesSelect();
      if (typesRes.success) {
        setPreceptorTypes(typesRes.preceptorTypes);
      }
    };
    fetchPreceptorTypes();
  }, []);

  const handleSubmit = async e => {
    e.preventDefault();

    if (!code.trim()) {
      setError('Por favor, ingrese el código.');
      return;
    }

    const result = await loginByCode({
      code,
      preceptorTypeId,
    });

    if (!result.success) {
      setError(result.message || 'Error al iniciar sesión.');
      return;
    }

    // Guardar token
    localStorage.setItem('token', result.data.token);

    setSuccess('Inicio de sesión exitoso.');
    setTimeout(() => navigate('/dashboard'), 1000);
  };

  return {
    code,
    setCode,
    preceptorTypeId,
    setPreceptorTypeId,
    preceptorTypes,
    error,
    success,
    handleSubmit,
  };
};
