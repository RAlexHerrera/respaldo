import { Router } from 'express';
import {
  assignPreceptorToStudents,
  assignPreceptorToStudentsExcel,
  createStudent,
  getCandidates,
  getStudentsFromMongo,
} from './student.controller.js';
import multer from 'multer';
const upload = multer({ dest: 'uploads/' });

const router = Router();

router.get('/', getCandidates);
router.get('/getstudents', getStudentsFromMongo);
router.post('/students', createStudent);
router.post('/assign-preceptor', assignPreceptorToStudents);
router.put(
  '/assign-preceptor-excel',
  upload.single('file'), // 👈 esto es crucial
  assignPreceptorToStudentsExcel
);
export default router;
