import { Link, useLocation } from 'react-router-dom';

export const Navbar = () => {
  const location = useLocation();

  const navItems = [
    //{ path: '/health', label: 'Health', active: false },
    { path: '/login', label: 'Login', active: false },
    { path: '/token', label: 'Login por Token', active: false },
    { path: '/loginbyCarne', label: 'Login por Carné', active: false },
    { path: '/createRol', label: 'Crear Rol', active: false },
    { path: '/CreatePreceptorType', label: 'Crear Tipo Preceptor', active: false },
    { path: '/CreateUser', label: 'Crear Usuario (Email)', active: false },
    { path: '/CreateUserbyCode', label: 'Crear Usuario (Código)', active: false },
    { path: '/', label: '(Código)', active: false },
  ];

  return (
    <header className="bg-gradient-to-r from-blue-800 via-blue-700 to-blue-600 text-white shadow-xl">
      <div className="container mx-auto px-4">
        {/* Navbar compacto */}
        <nav className="flex items-center justify-between py-3">
          <Link
            to="/"
            className="flex items-center space-x-3 transition-opacity duration-300 hover:opacity-80"
          >
            <div className="flex h-10 w-10 items-center justify-center">
              <img
                src="https://i.ibb.co/7xvShsYX/Escudo-Transparente.png"
                alt="Escudo Kinal"
                className="h-10 w-10 object-contain"
              />
            </div>
            <div>
              <span className="block text-lg font-semibold">Sistema de Preceptorías</span>
              <span className="text-xs font-light text-blue-100">Fundación Kinal</span>
            </div>
          </Link>

          <ul className="flex space-x-2">
            {navItems.map(item => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-300 ${
                    location.pathname === item.path
                      ? 'bg-opacity-20 bg-blue-700 text-white shadow-lg backdrop-blur-sm'
                      : 'hover:bg-opacity-10 hover:bg-gray-200 hover:text-blue-700'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};
