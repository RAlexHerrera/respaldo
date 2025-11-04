export const getMorganConfig = () => {
  process.loadEnvFile();

  const logLevel = process.env.LOG_LEVEL || 'info';
  const nodeEnv = process.env.NODE_ENV || 'development';

  const devFormat = ':method :url :status :res[content-length] - :response-time ms - :date[clf]';

  const prodFormat =
    ':remote-addr - :remote-user [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent"';

  const configs = {
    debug: {
      format: nodeEnv === 'production' ? prodFormat : devFormat,
      options: {
        skip: () => false,
      },
    },
    info: {
      format: nodeEnv === 'production' ? 'combined' : 'dev',
      options: {
        skip: (req, res) => res.statusCode >= 400,
      },
    },
    warn: {
      format: 'short',
      options: {
        skip: (req, res) => res.statusCode < 400,
      },
    },
    error: {
      format: 'tiny',
      options: {
        skip: (req, res) => res.statusCode < 500,
      },
    },
  };

  return configs[logLevel] || configs.info;
};

export const getMorganErrorConfig = () => {
  return {
    format:
      ':method :url :status :res[content-length] - :response-time ms - :date[clf] - ERROR: :error',
    options: {
      skip: (req, res) => res.statusCode < 400,
    },
  };
};

export const getMorganAuthConfig = () => {
  return {
    format: ':method :url :status - :response-time ms - AUTH: :req[authorization]',
    options: {
      skip: req => !req.url.includes('/auth'),
    },
  };
};
