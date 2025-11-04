// src/hooks/useCreateUserByEmail.js
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUser, getRolesSelect, getPreceptorTypesSelect } from '../services/apiService';
export const useCreateUserByEmail = () => {
  const navigate = useNavigate();

  // Campos
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [roleId, setRoleId] = useState('');
  const [preceptorTypeId, setPreceptorTypeId] = useState('');

  // Selects
  const [roles, setRoles] = useState([]);
  const [preceptorTypes, setPreceptorTypes] = useState([]);

  // Mensajes
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchSelects = async () => {
      const [rolesRes, typesRes] = await Promise.all([getRolesSelect(), getPreceptorTypesSelect()]);
      if (rolesRes.success) setRoles(rolesRes.roles);
      if (typesRes.success) setPreceptorTypes(typesRes.preceptorTypes);
    };
    fetchSelects();
  }, []);

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('Por favor, complete los campos obligatorios.');
      return;
    }

    const result = await createUser({
      name,
      email,
      password,
      roleId,
      preceptorTypeId,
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
    email,
    setEmail,
    password,
    setPassword,
    roleId,
    setRoleId,
    preceptorTypeId,
    setPreceptorTypeId,
    roles,
    preceptorTypes,
    error,
    success,
    handleSubmit,
  };
};
