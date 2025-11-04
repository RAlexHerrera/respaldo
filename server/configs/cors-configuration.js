export const corsDevelopment = {
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  credentials: true,
  optionsSuccessStatus: 200,
};

export const corsProduction = {
  origin: (origin, callback) => {
    process.loadEnvFile();
    const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',') || [];

    if (!origin) {
      return callback(null, true);
    }

    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    } else {
      return callback(new Error('No permitido por política CORS'), false);
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'Origin'],
  credentials: true,
  maxAge: 86400,
  optionsSuccessStatus: 200,
};

export const getCorsConfig = () => {
  process.loadEnvFile();
  const isProduction = process.env.NODE_ENV === 'production';
  return isProduction ? corsProduction : corsDevelopment;
};

export const corsAuth = {
  origin: (origin, callback) => {
    process.loadEnvFile();
    const isProduction = process.env.NODE_ENV === 'production';

    if (!isProduction) {
      return callback(null, true);
    }

    const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',') || [];

    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    } else {
      return callback(new Error('No autorizado para autenticación'), false);
    }
  },
  methods: ['POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  maxAge: 3600,
};
