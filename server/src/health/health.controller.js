import mongoose from 'mongoose';
import _ from 'lodash';
import { getPgsqlPool } from '../../configs/pgsql.js';

const checkDatabaseStatus = async () => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return {
        status: 'disconnected',
        readyState: mongoose.connection.readyState,
        message: 'MongoDB no está conectado',
      };
    }

    const pingResult = await mongoose.connection.db.admin().ping();

    if (pingResult.ok === 1) {
      return {
        status: 'connected',
        readyState: mongoose.connection.readyState,
        host: mongoose.connection.host,
        port: mongoose.connection.port,
        name: mongoose.connection.name,
        message: 'MongoDB funcionando correctamente',
      };
    } else {
      return {
        status: 'error',
        readyState: mongoose.connection.readyState,
        message: 'Error en el ping a MongoDB',
      };
    }
  } catch (error) {
    return {
      status: 'error',
      readyState: mongoose.connection.readyState,
      message: `Error al verificar MongoDB: ${error.message}`,
    };
  }
};

export const getHealthStatus = async (req, res) => {
  try {
    process.loadEnvFile();

    const databaseStatus = await checkDatabaseStatus();

    const healthData = {
      success: true,
      message: 'API de Preceptorías funcionando correctamente',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
      version: process.env.API_VERSION || 'v1',
      server: {
        port: process.env.PORT || 5001,
        nodejs: process.version,
        platform: process.platform,
        arch: process.arch,
        memory: {
          used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024) + ' MB',
          total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024) + ' MB',
        },
      },
      database: {
        ...databaseStatus,
        uri: process.env.MONGODB_URI ? 'configured' : 'not configured',
      },
    };

    if (databaseStatus.status !== 'connected') {
      return res.status(503).json({
        ...healthData,
        success: false,
        message: 'Servicio parcialmente disponible - problemas con la base de datos',
      });
    }

    return res.status(200).json(healthData);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Error en el health check',
      error: error.message,
      timestamp: new Date().toISOString(),
    });
  }
};

export const getBasicHealth = (req, res) => {
  const systemInfo = {
    success: true,
    message: '¡Hot reload de código funcionando en tiempo real!',
    timestamp: new Date().toISOString(),
    hotReload: {
      enabled: true,
      nodemon: 'Activo',
      watchFiles: ['src', 'configs', 'middlewares', 'helpers', 'utils', 'index.js'],
      dependencyWatch: 'Configurado',
    },
    dependencies: {
      newlyInstalled: ['lodash'],
      lodashVersion: _.VERSION,
      test: _.capitalize('hot reload con dependencias funciona!'),
    },
  };

  res.status(200).json(systemInfo);
};

export const getRoles = async (req, res) => {
  try {
    const pool = getPgsqlPool();

    const query = `
      SELECT id, name, guard_name, created_at, updated_at
      FROM public.roles
    `;

    const result = await pool.query(query);

    // Mapear solo id y name como solicita el usuario
    const roles = result.rows.map(role => ({
      id: role.id,
      name: role.name,
    }));

    return res.status(200).json({
      success: true,
      message: 'Roles obtenidos exitosamente con nueva prueba',
      data: roles,
      total: roles.length,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error al consultar roles:', error);

    return res.status(500).json({
      success: false,
      message: 'Error al obtener los roles',
      error: error.message,
      timestamp: new Date().toISOString(),
    });
  }
};
