import { Router } from 'express';
import { createPreceptorType } from './preceptorType.controller.js';

const router = Router();

router.post('/createPreceptorType', createPreceptorType);

export default router;
