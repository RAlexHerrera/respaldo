import { useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { useNavigate } from 'react-router-dom';
import { useTokenLogin } from '../hooks/useTokenLogin';

export const TokenPage = () => {
  useEffect(() => {
    document.title = 'Preceptorías | Login por Código';
  }, []);

  const navigate = useNavigate();
  const { token, setToken, error, loading, handleLogin } = useTokenLogin();

  const handleSubmit = async e => {
    e.preventDefault();
    await handleLogin(navigate);
  };

  return (
    <Layout>
      <div className="mx-auto max-w-md">
        <div className="mb-8 rounded-xl bg-white p-8 shadow-lg">
          <h2 className="mb-6 text-3xl font-bold text-orange-500">Login por Código Único</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="rounded bg-red-100 px-4 py-2 text-red-600">{error}</div>}

            <div>
              <label className="block text-sm font-medium text-black">Código único</label>
              <input
                type="text"
                className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-black focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none"
                value={token}
                onChange={e => setToken(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded bg-orange-500 px-4 py-2 font-semibold text-white hover:bg-orange-600 disabled:opacity-50"
            >
              {loading ? 'Iniciando...' : 'Iniciar sesión con código'}
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
};
