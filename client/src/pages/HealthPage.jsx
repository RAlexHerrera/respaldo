import { useEffect } from 'react';
import { useHealth } from '../hooks/useHealth';
import { Layout } from '../components/layout/Layout';
import { HealthInfo } from '../components/ui/HealthInfo';
import { RolesInfo } from '../components/ui/RolesInfo';

export const HealthPage = () => {
  const {
    healthData,
    rolesData,
    isLoading,
    isLoadingRoles,
    error,
    rolesError,
    checkHealth,
    getRoles,
    clearData,
    clearRolesData,
  } = useHealth();

  useEffect(() => {
    document.title = 'Preceptorías | Health';
  }, []);

  const handleCheckHealth = () => {
    checkHealth();
  };

  const handleClearData = () => {
    clearData();
  };

  const handleGetRoles = () => {
    getRoles();
  };

  const handleClearRolesData = () => {
    clearRolesData();
  };

  return (
    <Layout>
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 rounded-xl bg-white p-8 shadow-lg">
          <h2 className="mb-4 text-3xl font-bold text-blue-700">Estado del Servidor 🔍</h2>
          <p className="mb-6 text-lg leading-relaxed text-gray-700">
            Verifica el estado y la conectividad del servidor de la aplicación.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={handleCheckHealth}
              disabled={isLoading}
              className="rounded-lg bg-gradient-to-r from-blue-800 to-blue-500 px-6 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:cursor-pointer hover:from-blue-700 hover:to-blue-600 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading ? 'Verificando...' : 'Verificar Estado del Servidor'}
            </button>

            {(healthData || error) && (
              <button
                onClick={handleClearData}
                className="rounded-lg bg-gray-500 px-6 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:cursor-pointer hover:bg-gray-600 hover:shadow-lg"
              >
                Limpiar
              </button>
            )}
          </div>
        </div>

        <div className="overflow-hidden rounded-xl bg-white shadow-lg">
          <HealthInfo healthData={healthData} error={error} isLoading={isLoading} />
        </div>

        <div className="mt-8 mb-8 rounded-xl bg-white p-8 shadow-lg">
          <h2 className="mb-4 text-3xl font-bold text-blue-700">Base de Datos PostgreSQL 🗃️</h2>
          <p className="mb-6 text-lg leading-relaxed text-gray-700">
            Consulta información desde la base de datos PostgreSQL remota.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={handleGetRoles}
              disabled={isLoadingRoles}
              className="rounded-lg bg-gradient-to-r from-blue-800 to-blue-500 px-6 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:cursor-pointer hover:from-blue-700 hover:to-blue-600 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoadingRoles ? 'Cargando...' : 'Obtener Roles de PostgreSQL'}
            </button>

            {(rolesData || rolesError) && (
              <button
                onClick={handleClearRolesData}
                className="rounded-lg bg-gray-500 px-6 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:cursor-pointer hover:bg-gray-600 hover:shadow-lg"
              >
                Limpiar Roles
              </button>
            )}
          </div>
        </div>

        <div className="overflow-hidden rounded-xl bg-white shadow-lg">
          <RolesInfo
            rolesData={rolesData}
            rolesError={rolesError}
            isLoadingRoles={isLoadingRoles}
          />
        </div>
      </div>
    </Layout>
  );
};
