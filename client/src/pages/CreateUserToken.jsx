// src/pages/CreateUserByCodePage.jsx
import { useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { useCreateUserByCode } from '../hooks/useCreateUserByCode';

export const CreateUserByCode = () => {
  useEffect(() => {
    document.title = 'Preceptorías | Crear Usuario (Código)';
  }, []);

  const {
    name,
    setName,
    code,
    setCode,
    preceptorTypeId,
    setPreceptorTypeId,
    preceptorTypes,
    error,
    success,
    handleSubmit,
  } = useCreateUserByCode();

  return (
    <Layout>
      <div className="mx-auto max-w-md">
        <div className="rounded-xl bg-white p-8 shadow-lg">
          <h2 className="mb-6 text-3xl font-bold text-orange-500">Crear Usuario (Código)</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="rounded bg-red-100 p-2 text-red-700">{error}</div>}
            {success && <div className="rounded bg-green-100 p-2 text-green-700">{success}</div>}

            <div>
              <label className="block text-sm text-black">Nombre</label>
              <input
                type="text"
                className="w-full rounded border p-2 text-black"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm text-black">Código</label>
              <input
                type="text"
                className="w-full rounded border p-2 text-black"
                value={code}
                onChange={e => setCode(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm text-black">Tipo de Preceptor</label>
              <select
                className="w-full rounded border p-2 text-black"
                value={preceptorTypeId}
                onChange={e => setPreceptorTypeId(e.target.value)}
              >
                <option value="">Seleccione un tipo</option>
                {preceptorTypes.map(pt => (
                  <option key={pt._id} value={pt._id}>
                    {pt.name}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="w-full rounded bg-orange-500 px-4 py-2 text-white">
              Guardar Usuario
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
};
