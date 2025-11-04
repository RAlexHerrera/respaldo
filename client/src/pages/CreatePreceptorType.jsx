// src/pages/CreatePreceptorType.jsx
import { useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { useCreatePreceptorType } from '../hooks/useCreatePreceptorType';

export const CreatePreceptorType = () => {
  useEffect(() => {
    document.title = 'Preceptorías | Crear Tipo de Preceptor';
  }, []);

  const { name, setName, description, setDescription, error, success, handleSubmit } =
    useCreatePreceptorType();

  return (
    <Layout>
      <div className="mx-auto max-w-md">
        <div className="mb-8 rounded-xl bg-white p-8 shadow-lg">
          <h2 className="mb-6 text-3xl font-bold text-orange-500">Crear Tipo de Preceptor</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="rounded border border-red-400 bg-red-100 px-4 py-2 text-red-700">
                {error}
              </div>
            )}
            {success && (
              <div className="rounded border border-green-400 bg-green-100 px-4 py-2 text-green-700">
                {success}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700">Nombre</label>
              <input
                type="text"
                className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-black focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none"
                value={name}
                onChange={e => setName(e.target.value)}
                required
                autoComplete="off"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Descripción</label>
              <textarea
                className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-black focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none"
                value={description}
                onChange={e => setDescription(e.target.value)}
                maxLength={200}
              />
            </div>

            <button
              type="submit"
              className="w-full rounded bg-orange-500 px-4 py-2 font-semibold text-white hover:bg-orange-600"
            >
              Guardar Tipo de Preceptor
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
};
