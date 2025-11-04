import mongoose from 'mongoose';

process.loadEnvFile();

export const dbConnection = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || process.env.URI_MONGO;

    if (!mongoUri) {
      throw new Error('MONGODB_URI no está definida en las variables de entorno');
    }

    await mongoose.connect(mongoUri);

    console.log('Conexión exitosa a MongoDB');
    console.log(`Base de datos: ${mongoose.connection.name}`);
    console.log(`URI: ${mongoUri.replace(/\/\/[^:]+:[^@]+@/, '//***:***@')}`); // Ocultar credenciales en logs

    mongoose.connection.on('error', err => {
      console.error('Error de conexión a MongoDB:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.log('Desconectado de MongoDB');
    });

    mongoose.connection.on('reconnected', () => {
      console.log('Reconectado a MongoDB');
    });
  } catch (error) {
    console.error('Error al conectar con MongoDB:', error.message);
    throw error;
  }
};
