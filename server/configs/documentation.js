import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

process.loadEnvFile();

const swaggerOptions = {
  swaggerDefinition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Preceptorías - Fundación Kinal',
      version: process.env.API_VERSION || '1.0.0',
      description: 'API REST para el sistema de preceptorías de Fundación Kinal',
      contact: {
        name: 'Fundación Kinal',
        email: 'info@kinal.org.gt',
      },
    },
    servers: [
      {
        url: `http://localhost:${process.env.EXTERNAL_PORT || 5001}${process.env.API_PREFIX || '/api'}/${process.env.API_VERSION || 'v1'}/`,
        description: 'Servidor de desarrollo (Puerto externo Docker)',
      },
      {
        url: `http://localhost:${process.env.PORT || 5001}${process.env.API_PREFIX || '/api'}/${process.env.API_VERSION || 'v1'}/`,
        description: 'Servidor interno (Puerto del contenedor)',
      },
    ],
    tags: [
      {
        name: 'Health',
        description: 'Endpoints para verificar el estado del servicio',
      },
    ],
  },
  apis: ['./src/health/*.js'],
};

const swaggerDocs = swaggerJSDoc(swaggerOptions);

export { swaggerDocs, swaggerUi };
