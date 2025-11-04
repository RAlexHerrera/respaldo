import { useState } from 'react';
import {
  checkHealth as fetchCheckHealth,
  ping as fetchPing,
  getRoles as fetchGetRoles,
} from '../services/apiService';

export const useHealth = () => {
  const [healthData, setHealthData] = useState(null);
  const [rolesData, setRolesData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingRoles, setIsLoadingRoles] = useState(false);
  const [error, setError] = useState(null);
  const [rolesError, setRolesError] = useState(null);

  const checkHealth = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchCheckHealth();

      if (data.error) {
        setError(data.message);
        setHealthData(null);
      } else {
        setHealthData(data);
      }
    } catch {
      setError('No se pudo conectar con el servidor');
      setHealthData(null);
    } finally {
      setIsLoading(false);
    }
  };

  const pingServer = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchPing();

      if (data.error) {
        setError(data.message);
        setHealthData(null);
      } else {
        setHealthData(data);
      }
    } catch {
      setError('No se pudo conectar con el servidor');
      setHealthData(null);
    } finally {
      setIsLoading(false);
    }
  };

  const clearData = () => {
    setHealthData(null);
    setError(null);
  };

  const getRoles = async () => {
    setIsLoadingRoles(true);
    setRolesError(null);

    try {
      const data = await fetchGetRoles();

      if (data.error) {
        setRolesError(data.message);
        setRolesData(null);
      } else {
        setRolesData(data);
      }
    } catch {
      setRolesError('No se pudo obtener los roles del servidor');
      setRolesData(null);
    } finally {
      setIsLoadingRoles(false);
    }
  };

  const clearRolesData = () => {
    setRolesData(null);
    setRolesError(null);
  };

  return {
    healthData,
    rolesData,
    isLoading,
    isLoadingRoles,
    error,
    rolesError,
    checkHealth,
    pingServer,
    getRoles,
    clearData,
    clearRolesData,
  };
};
