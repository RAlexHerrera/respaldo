import { Router } from 'express';
import { getHealthStatus, getBasicHealth, getRoles } from './health.controller.js';

const router = Router();

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Health check detallado del servicio
 *     description: Verifica el estado completo del servicio incluyendo conexión a base de datos, memoria del servidor y información del sistema
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Servicio funcionando correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "API de Preceptorías funcionando correctamente"
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                 uptime:
 *                   type: number
 *                   example: 3600.123
 *                 environment:
 *                   type: string
 *                   example: "development"
 *                 version:
 *                   type: string
 *                   example: "v1"
 *       503:
 *         description: Servicio parcialmente disponible (problemas con base de datos)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: "Servicio parcialmente disponible - problemas con la base de datos"
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: "Error en el health check"
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 */
router.get('/', getHealthStatus);

/**
 * @swagger
 * /health/ping:
 *   get:
 *     summary: Health check básico
 *     description: Verifica rápidamente si el servicio está respondiendo
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Servicio respondiendo correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "OK"
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                   example: "2025-07-31T18:30:00.000Z"
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: "Error interno del servidor"
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 */
router.get('/ping', getBasicHealth);

/**
 * @swagger
 * /health/roles:
 *   get:
 *     summary: Obtener roles desde PostgreSQL
 *     description: Consulta la tabla roles de PostgreSQL y devuelve solo id y name
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Roles obtenidos exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Roles obtenidos exitosamente"
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 1
 *                       name:
 *                         type: string
 *                         example: "superadmin"
 *                 total:
 *                   type: integer
 *                   example: 11
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *       500:
 *         description: Error al obtener los roles
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: "Error al obtener los roles"
 *                 error:
 *                   type: string
 *                   example: "Database connection error"
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 */
router.get('/roles', getRoles);

export default router;
