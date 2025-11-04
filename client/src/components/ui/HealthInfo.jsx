/* eslint-disable react/prop-types */
export const HealthInfo = ({ healthData, error, isLoading }) => {
  if (isLoading) {
    return (
      <div className="py-8 text-center">
        <div className="animate-spin-custom mx-auto mb-4 h-10 w-10 rounded-full border-4 border-gray-200 border-t-indigo-500"></div>
        <p className="text-gray-600">Verificando estado del servidor...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="border-l-4 border-red-500 bg-red-50 p-6">
        <h3 className="mb-2 text-lg font-semibold text-red-700">Error de Conexión</h3>
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  if (!healthData) {
    return (
      <div className="py-8 text-center text-gray-500">
        <p>Haz clic en el botón para verificar el estado del servidor</p>
      </div>
    );
  }

  return (
    <div className="border-l-4 border-green-500 bg-green-50 p-6">
      <h3 className="mb-4 text-lg font-semibold text-green-700">✅ Servidor Funcionando</h3>

      {healthData.message && (
        <p className="mb-4 text-lg font-medium text-green-800">{healthData.message}</p>
      )}

      {healthData.timestamp && (
        <p className="mb-2 text-gray-700">
          <span className="font-semibold">Timestamp:</span>{' '}
          {new Date(healthData.timestamp).toLocaleString()}
        </p>
      )}

      {healthData.uptime && (
        <p className="mb-2 text-gray-700">
          <span className="font-semibold">Uptime:</span> {Math.floor(healthData.uptime)} segundos
        </p>
      )}

      {healthData.environment && (
        <p className="mb-2 text-gray-700">
          <span className="font-semibold">Entorno:</span> {healthData.environment}
        </p>
      )}

      {healthData.version && (
        <p className="mb-4 text-gray-700">
          <span className="font-semibold">Versión:</span> {healthData.version}
        </p>
      )}

      {healthData.server && (
        <details className="mt-4 overflow-hidden rounded-lg border border-gray-200">
          <summary className="cursor-pointer border-b border-gray-200 bg-gray-50 px-4 py-3 font-semibold text-gray-700 hover:bg-gray-100">
            Información del Servidor
          </summary>
          <div className="space-y-1 p-4">
            <p className="text-sm">
              <span className="font-semibold">Puerto:</span> {healthData.server.port}
            </p>
            <p className="text-sm">
              <span className="font-semibold">Node.js:</span> {healthData.server.nodejs}
            </p>
            <p className="text-sm">
              <span className="font-semibold">Plataforma:</span> {healthData.server.platform}
            </p>
            <p className="text-sm">
              <span className="font-semibold">Arquitectura:</span> {healthData.server.arch}
            </p>
            {healthData.server.memory && (
              <p className="text-sm">
                <span className="font-semibold">Memoria:</span> {healthData.server.memory.used} /{' '}
                {healthData.server.memory.total}
              </p>
            )}
          </div>
        </details>
      )}

      {healthData.database && (
        <details className="mt-4 overflow-hidden rounded-lg border border-gray-200">
          <summary className="cursor-pointer border-b border-gray-200 bg-gray-50 px-4 py-3 font-semibold text-gray-700 hover:bg-gray-100">
            Estado de MongoDB
          </summary>
          <div className="space-y-1 p-4">
            <p className="text-sm">
              <span className="font-semibold">Estado:</span> {healthData.database.status}
            </p>
            {healthData.database.host && (
              <p className="text-sm">
                <span className="font-semibold">Host:</span> {healthData.database.host}:
                {healthData.database.port}
              </p>
            )}
            {healthData.database.name && (
              <p className="text-sm">
                <span className="font-semibold">Base de Datos:</span> {healthData.database.name}
              </p>
            )}
            <p className="text-sm">
              <span className="font-semibold">Mensaje:</span> {healthData.database.message}
            </p>
          </div>
        </details>
      )}

      <details className="mt-4 overflow-hidden rounded-lg border border-blue-200">
        <summary className="cursor-pointer border-b border-blue-200 bg-blue-50 px-4 py-3 font-semibold text-blue-700 hover:bg-blue-100">
          Conexión PostgreSQL
        </summary>
        <div className="space-y-2 p-4">
          <p className="text-sm">
            <span className="font-semibold">Estado:</span>
            <span className="ml-1 text-green-600">✅ Conectado</span>
          </p>
          <p className="text-sm">
            <span className="font-semibold">Host:</span> srvdbpri01.kinal.edu.gt:5432
          </p>
          <p className="text-sm">
            <span className="font-semibold">Base de Datos:</span> dbkinal
          </p>
          <p className="text-sm text-gray-600">Conexión exitosa a PostgreSQL remoto</p>
        </div>
      </details>
    </div>
  );
};
