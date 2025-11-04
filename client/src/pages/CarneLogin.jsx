// src/pages/CarneLogin.jsx
import { useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { useCarneLogin } from '../hooks/useCarneLogin';

export const CarneLogin = () => {
  useEffect(() => {
    document.title = 'Preceptorías | Login por Carné';
  }, []);

  const { carnet, error, handleChange, handleSubmit } = useCarneLogin();

  return (
    <Layout>
      <div className="mx-auto max-w-md">
        <div className="mb-8 rounded-xl bg-white p-8 shadow-lg">
          <h2 className="mb-6 text-3xl font-bold text-orange-500">Login por Carné</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="rounded bg-red-100 px-4 py-2 text-red-600">{error}</div>}

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Número de carné (7 dígitos)
              </label>
              <input
                type="text"
                inputMode="numeric"
                pattern="\d*"
                className="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none"
                value={carnet}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full rounded bg-orange-500 px-4 py-2 font-semibold text-white hover:bg-orange-600"
            >
              Iniciar sesión con Carné
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
};
