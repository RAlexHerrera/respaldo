import pkg from 'pg';
const { Pool } = pkg;

process.loadEnvFile();

let pool;

export const pgsqlConnection = async () => {
  try {
    const pgsqlUri = process.env.PGSQL_URI;
    const host = process.env.PGSQL_HOST;
    const port = process.env.PGSQL_PORT;
    const database = process.env.PGSQL_DATABASE;
    const username = process.env.PGSQL_USERNAME;
    const password = process.env.PGSQL_PASSWORD;

    if (!pgsqlUri && (!host || !port || !database || !username || !password)) {
      throw new Error('Variables de PostgreSQL no están definidas en las variables de entorno');
    }

    const config = pgsqlUri
      ? {
          connectionString: pgsqlUri,
          ssl: {
            rejectUnauthorized: false, // Para conexiones SSL con certificados auto-firmados
          },
        }
      : {
          host,
          port: parseInt(port),
          database,
          user: username,
          password,
          ssl: {
            rejectUnauthorized: false,
          },
        };

    pool = new Pool(config);

    // Probar la conexión
    const client = await pool.connect();
    await client.query('SELECT NOW()');
    client.release();

    console.log('Conexión exitosa a PostgreSQL');
    console.log(`Base de datos: ${database}`);
    console.log(`Host: ${host}:${port}`);
    console.log(
      `URI: ${(pgsqlUri || `postgresql://${username}:***@${host}:${port}/${database}`).replace(/\/\/[^:]+:[^@]+@/, '//***:***@')}`
    ); // Ocultar credenciales en logs

    pool.on('error', err => {
      console.error('Error de conexión a PostgreSQL:', err);
    });

    pool.on('connect', () => {
      console.log('Conectado a PostgreSQL');
    });

    pool.on('remove', () => {
      console.log('Cliente removido del pool de PostgreSQL');
    });
  } catch (error) {
    console.error('Error al conectar con PostgreSQL:', error.message);
    throw error;
  }
};

export const getPgsqlPool = () => {
  if (!pool) {
    throw new Error('Pool de PostgreSQL no inicializado. Llama primero a pgsqlConnection()');
  }
  return pool;
};

export const closePgsqlConnection = async () => {
  if (pool) {
    await pool.end();
    console.log('Conexión a PostgreSQL cerrada');
  }
};
