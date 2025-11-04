// src/hooks/useCreateUserByCode.js
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUserbyCode, getRolesSelect, getPreceptorTypesSelect } from '../services/apiService';

export const useCreateUserByCode = () => {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [roleId, setRoleId] = useState('');
  const [preceptorTypeId, setPreceptorTypeId] = useState('');
  const [preceptorTypes, setPreceptorTypes] = useState([]);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchSelects = async () => {
      const [rolesRes, typesRes] = await Promise.all([getRolesSelect(), getPreceptorTypesSelect()]);

      // Buscar automáticamente el rol "Preceptor"
      if (rolesRes.success && Array.isArray(rolesRes.roles)) {
        const preceptorRole = rolesRes.roles.find(r => r.name === 'Preceptor');
        if (preceptorRole) setRoleId(preceptorRole._id);
      }

      if (typesRes.success) setPreceptorTypes(typesRes.preceptorTypes);
    };

    fetchSelects();
  }, []);

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name.trim() || !code.trim()) {
      setError('Por favor, complete los campos obligatorios.');
      return;
    }
    if (!roleId) {
      setError('No se pudo asignar el rol "Preceptor". Intenta de nuevo.');
      return;
    }

    const result = await createUserbyCode({
      name,
      code,
      roleId: roleId || undefined, // 👈 evita castear ""
      preceptorTypeId: preceptorTypeId || undefined,
    });

    if (!result.success) {
      setError(result.message || 'Error al crear el usuario.');
      return;
    }

    setSuccess(`Usuario "${result.user?.name || name}" creado correctamente.`);
    setTimeout(() => navigate('/usuarios'), 1500);
  };

  return {
    name,
    setName,
    code,
    setCode,
    roleId,
    preceptorTypeId,
    setPreceptorTypeId,
    preceptorTypes,
    error,
    success,
    handleSubmit,
  };
};
