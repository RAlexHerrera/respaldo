/* eslint-disable react/prop-types */
import { Navbar } from '../navigation/Navbar';

export const Layout = ({ children }) => {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      {/* Navegación principal */}
      <Navbar />

      <main className="flex-1 py-10">
        <div className="mx-auto max-w-6xl px-5">{children}</div>
      </main>

      <footer className="py-5 text-center text-gray-500">
        <div className="mx-auto max-w-6xl px-5">
          <p>&copy; 2025 Fundación Kinal</p>
        </div>
      </footer>
    </div>
  );
};
