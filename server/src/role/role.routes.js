import { Router } from 'express';
import { createRole } from './role.controller.js';

const router = Router();

router.post('/createRol', createRole);

export default router;
