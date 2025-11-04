import { useEffect } from 'react';
import { Layout } from '../components/layout/Layout';

export const WelcomePage = () => {
  useEffect(() => {
    document.title = 'Preceptorías | Inicio';
  }, []);

  return (
    <Layout>
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 rounded-xl bg-white p-8 shadow-lg">
          <h2 className="mb-4 text-3xl font-bold text-orange-500">
            ¡Bienvenido al Sistema de Preceptorías!
          </h2>
          <ul className="mb-6 list-inside list-disc space-y-2 text-lg leading-relaxed text-gray-700">
            <li>
              Aplicación con diseño con fines demostrativos, no es el diseño final del sistema.
            </li>
            <li>
              Haz clic en el botón Health para comprobar la funcionalidad integral del proyecto.
            </li>
          </ul>
        </div>
      </div>
    </Layout>
  );
};
