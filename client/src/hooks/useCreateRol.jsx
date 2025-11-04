import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createRol } from '../services/apiService';

export const useCreateRol = () => {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // título del documento
  useEffect(() => {
    document.title = 'Preceptorías | Crear Rol';
  }, []);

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

  // Limpiar inputs cuando hay un success
  useEffect(() => {
    if (success) {
      setName('');
      setDescription('');
    }
  }, [success]);

  const handleSubmit = async e => {
    e.preventDefault();

    if (!name.trim()) {
      setError('Por favor, ingrese un nombre de rol.');
      return;
    }

    const result = await createRol({ name, description });

    if (!result.success) {
      setError(result.message || 'Error al crear el rol.');
      return;
    }

    setSuccess(`Rol "${result.data?.role?.name || name}" creado correctamente.`);
    setError('');
    setName('');
    setDescription('');

    // Redirigir después de un breve tiempo
    setTimeout(() => navigate('/roles'), 1500);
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
