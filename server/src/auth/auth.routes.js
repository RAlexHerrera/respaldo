import { Router } from 'express';
import { login, loginByCode } from './auth.controller.js';

const router = Router();

router.post('/login', login);
router.post('/loginByCode', loginByCode);
export default router;
