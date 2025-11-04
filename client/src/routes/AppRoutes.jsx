import { Routes, Route } from 'react-router-dom';
import { WelcomePage } from '../pages/WelcomePage';
import { LoginPage } from '../pages/LoginPage.jsx';
import { TokenPage } from '../pages/TokenLogin';
import { HealthPage } from '../pages/HealthPage';
import { CreateRol } from '../pages/CreateRol.jsx';
import { CreatePreceptorType } from '../pages/CreatePreceptorType.jsx';
import { CreateUserByEmailPage } from '../pages/CreateUser.jsx';
import { CreateUserByCode } from '../pages/CreateUserToken.jsx';
import { AlumnosPage } from '../pages/AlumnosPage.jsx';
import { CarneLogin } from '../pages/CarneLogin.jsx';
import { CreateAlumnoPage } from '../pages/CreateAlumno.jsx';
import { PreceptorsPage } from '../pages/PreceptorsPage.jsx';
import { AsignarPreceptorPage } from '../pages/AsignarPreceptorPage.jsx';

/**
 * Configuración principal de rutas de la aplicación
 * Esta estructura permitirá agregar fácilmente nuevas rutas conforme crezca el proyecto
 */
export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<WelcomePage />} />
      <Route path="/health" element={<HealthPage />} />
      <Route path="/dashboard" element={<AlumnosPage />} />
      {/* Futuras rutas se agregarán aquí */}
      <Route path="*" element={<WelcomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/token" element={<TokenPage />} />
      <Route path="/createRol" element={<CreateRol />} />
      <Route path="/CreatePreceptorType" element={<CreatePreceptorType />} />
      <Route path="/CreateUser" element={<CreateUserByEmailPage />} />
      <Route path="/CreateUserbyCode" element={<CreateUserByCode />} />
      <Route path="/loginbyCarne" element={<CarneLogin />} />
      <Route path="/CreateStudent" element={<CreateAlumnoPage />} />
      <Route path="/Preceptors" element={<PreceptorsPage />} />
      <Route path="/AsignarPreceptorPage" element={<AsignarPreceptorPage />} />
    </Routes>
  );
};
