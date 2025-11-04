/* eslint-disable react/prop-types */
export const RolesInfo = ({ rolesData, rolesError, isLoadingRoles }) => {
  if (isLoadingRoles) {
    return (
      <div className="py-8 text-center">
        <div className="animate-spin-custom mx-auto mb-4 h-10 w-10 rounded-full border-4 border-gray-200 border-t-blue-500"></div>
        <p className="text-gray-600">Cargando roles desde PostgreSQL...</p>
      </div>
    );
  }

  if (rolesError) {
    return (
      <div className="border-l-4 border-red-500 bg-red-50 p-6">
        <h3 className="mb-2 text-lg font-semibold text-red-700">Error al cargar roles</h3>
        <p className="text-red-600">{rolesError}</p>
      </div>
    );
  }

  if (!rolesData) {
    return (
      <div className="py-8 text-center text-gray-500">
        <p>Haz clic en el botón para cargar los roles desde PostgreSQL</p>
      </div>
    );
  }

  return (
    <div className="border-l-4 border-blue-500 bg-blue-50 p-6">
      <h3 className="mb-4 text-lg font-semibold text-blue-700">🗃️ Roles desde PostgreSQL</h3>

      {rolesData.message && (
        <p className="mb-4 text-lg font-medium text-blue-800">{rolesData.message}</p>
      )}

      <div className="mb-4 flex items-center justify-between">
        <p className="text-gray-700">
          <span className="font-semibold">Total de roles:</span> {rolesData.total}
        </p>
        {rolesData.timestamp && (
          <p className="text-sm text-gray-600">{new Date(rolesData.timestamp).toLocaleString()}</p>
        )}
      </div>

      {rolesData.data && rolesData.data.length > 0 && (
        <div className="mt-4">
          <h4 className="mb-3 font-semibold text-gray-700">Lista de Roles:</h4>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3">
            {rolesData.data.map(role => (
              <div
                key={role.id}
                className="flex items-center justify-between rounded-lg border border-blue-200 bg-white p-3 shadow-sm"
              >
                <span className="font-medium text-gray-800">{role.name}</span>
                <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-600">
                  ID: {role.id}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {rolesData.data && rolesData.data.length === 0 && (
        <div className="mt-4 text-center text-gray-500">
          <p>No se encontraron roles en la base de datos</p>
        </div>
      )}
    </div>
  );
};
