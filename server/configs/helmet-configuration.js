export const helmetDevelopment = {
  contentSecurityPolicy: false,

  crossOriginResourcePolicy: { policy: 'cross-origin' },

  hsts: false,

  frameguard: false,
};

export const helmetProduction = {
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", 'data:', 'https:'],
      connectSrc: ["'self'"],
      fontSrc: ["'self'"],
      objectSrc: ["'none'"],
      mediaSrc: ["'self'"],
      frameSrc: ["'none'"],
    },
  },

  crossOriginResourcePolicy: { policy: 'same-site' },

  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true,
  },

  frameguard: { action: 'deny' },

  noSniff: true,

  hidePoweredBy: true,

  referrerPolicy: { policy: 'same-origin' },
};

export const getHelmetConfig = () => {
  process.loadEnvFile();

  const isProduction = process.env.NODE_ENV === 'production';
  return isProduction ? helmetProduction : helmetDevelopment;
};
