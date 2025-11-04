'use strict';
//librerías externas
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
// configuraciones
import { dbConnection } from './db.js';
import { pgsqlConnection } from './pgsql.js';
import { getCorsConfig } from './cors-configuration.js';
import { getHelmetConfig } from './helmet-configuration.js';
import { getMorganConfig } from './morgan-configuration.js';
import { swaggerDocs, swaggerUi } from './documentation.js';
// rutas
import healthRoutes from '../src/health/health.routes.js';
import authRoutes from '../src/auth/auth.routes.js';
import roleRoutes from '../src/role/role.routes.js';
import preceptorTypeRoutes from '../src/preceptorType/preceptorType.routes.js';
import userRoutes from '../src/user/user.routes.js';

// ruutas a cet
import studentRoutes from '../src/student/student.routes.js';
// middlewares personalizados
import apiLimiter from '../middlewares/request-limit.js';

process.loadEnvFile();
const apiPrefix = process.env.API_PREFIX || '/api';
const apiVersion = process.env.API_VERSION || 'v1';
const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';
const morganConfig = getMorganConfig();

const middlewares = app => {
  app.use(express.urlencoded({ extended: false }));
  app.use(express.json());
  app.use(cors(getCorsConfig()));
  app.use(helmet(getHelmetConfig()));
  app.use(morgan(morganConfig.format, morganConfig.options));
  app.use(apiLimiter);
};

const routes = app => {
  app.use(`${apiPrefix}/${apiVersion}/health`, healthRoutes);
  app.use(`${apiPrefix}/${apiVersion}/auth`, authRoutes); // Aquí se agrega el login
  app.use(`${apiPrefix}/${apiVersion}/roles`, roleRoutes);
  app.use(`${apiPrefix}/${apiVersion}/preceptorType`, preceptorTypeRoutes);
  app.use(`${apiPrefix}/${apiVersion}/user`, userRoutes);

  app.use(`${apiPrefix}/${apiVersion}/alumnos`, studentRoutes);

  app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerDocs, {
      customCss: '.swagger-ui .topbar { display: none }',
      customSiteTitle: 'API Preceptorías - Fundación Kinal',
      customfavIcon: '/favicon.ico',
    })
  );

  app.get('/', (req, res) => {
    res.json({
      success: true,
      message: 'API de Preceptorías - Fundación Kinal',
      version: apiVersion,
      endpoints: {
        health: `${apiPrefix}/${apiVersion}/health`,
        healthPing: `${apiPrefix}/${apiVersion}/health/ping`,
        docs: '/api-docs',
      },
      timestamp: new Date().toISOString(),
    });
  });

  app.use((req, res) => {
    res.status(404).json({
      success: false,
      message: 'Ruta no encontrada',
      path: req.path,
      method: req.method,
      timestamp: new Date().toISOString(),
    });
  });

  app.use((err, req, res, _next) => {
    console.error('Error en el servidor:', err);

    const isDevelopment = process.env.NODE_ENV === 'development';

    res.status(err.status || 500).json({
      success: false,
      message: 'Error interno del servidor',
      ...(isDevelopment && {
        error: err.message,
        stack: err.stack,
      }),
      timestamp: new Date().toISOString(),
    });
  });
};

const conectarDB = async () => {
  try {
    // Conectar a MongoDB
    await dbConnection();

    // Conectar a PostgreSQL
    await pgsqlConnection();
  } catch (err) {
    console.error(`Error al conectar con las bases de datos: ${err.message}`);
  }
};

export const initServer = async () => {
  const app = express();

  app.set('trust proxy', 1);

  try {
    await conectarDB();
    middlewares(app);
    routes(app);

    app.listen(PORT, () => {
      console.log('\n' + '='.repeat(65));
      console.log('API DE PRECEPTORÍAS - FUNDACIÓN KINAL');
      console.log('='.repeat(65));
      console.log(` * Puerto: ${PORT}`);
      console.log(` * Entorno: ${NODE_ENV}`);
      console.log(` * URL: http://localhost:${PORT}`);
      console.log(` * Health Check: http://localhost:${PORT}${apiPrefix}/${apiVersion}/health`);
      console.log(` * Documentación: http://localhost:${PORT}/api-docs`);
      console.log('='.repeat(65) + '\n');
    });
  } catch (err) {
    console.error(`Error al iniciar el servidor: ${err.message}`);
  }
};
