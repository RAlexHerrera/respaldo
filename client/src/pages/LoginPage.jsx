import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { useLogin } from '../hooks/useLogin';

export const LoginPage = () => {
  useEffect(() => {
    document.title = 'Preceptorías | Login';
  }, []);

  const navigate = useNavigate();
  const { email, password, error, loading, setEmail, setPassword, handleLogin } = useLogin();

  const handleSubmit = async e => {
    e.preventDefault();
    await handleLogin(navigate);
  };

  const handleRedirectToToken = () => {
    navigate('/token');
  };

  return (
    <Layout>
      <div className="mx-auto max-w-md">
        <div className="mb-8 rounded-xl bg-white p-8 shadow-lg">
          <h2 className="mb-6 text-3xl font-bold text-orange-500">
            ¡Bienvenido al Sistema de Preceptorías!
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="rounded bg-red-100 px-4 py-2 text-red-600">{error}</div>}

            <div>
              <label className="block text-sm font-medium text-gray-700">Correo electrónico</label>
              <input
                type="email"
                className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-black focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Contraseña</label>
              <input
                type="password"
                className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-black focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded bg-orange-500 px-4 py-2 font-semibold text-white hover:bg-orange-600 disabled:opacity-50"
            >
              {loading ? 'Iniciando...' : 'Iniciar sesión'}
            </button>

            <button
              type="button"
              onClick={handleRedirectToToken}
              className="w-full rounded border border-orange-500 px-4 py-2 font-semibold text-orange-500 hover:bg-orange-50"
            >
              Ir a Token
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
};
