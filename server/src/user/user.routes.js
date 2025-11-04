import { Router } from 'express';
import multer from 'multer';
import {
  createUser,
  createUserbyCode,
  getRoles,
  getPreceptorTypes,
  getPreceptors,
  importPreceptorsFromExcel,
} from './user.controller.js';

const router = Router();
const upload = multer({ dest: 'uploads/' }); // carpeta temporal

router.post('/createUser', createUser);
router.post('/createUserbyCode', createUserbyCode);
// Nueva separación
router.get('/getRoles', getRoles);
router.get('/getPreceptors', getPreceptors);
router.get('/getPreceptorTypes', getPreceptorTypes);
router.post('/importPreceptors', upload.single('file'), importPreceptorsFromExcel);

export default router;
