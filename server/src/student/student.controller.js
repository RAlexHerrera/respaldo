// controllers/student.controller.js
import { getPgsqlPool } from '../../configs/pgsql.js';
import studentSchema from './student.model.js';
import userSchema from '../user/user.model.js';
import mongoose from 'mongoose';
import xlsx from 'xlsx';
import fs from 'fs';
import Role from '../role/role.model.js';

export const getCandidates = async (req, res) => {
  try {
    const pool = getPgsqlPool();

    const query = `
      SELECT 
        c.id AS candidate_id,
        c.record_number,
        c.ex_student,
        c.crm_id,
        p.first_name,
        p.last_name,
        p.cui,
        p.phone1,
        p.religion,
        ce.name AS center_name,
        ca.name AS career_name,
        ca.code AS career_code,
        ca.type AS career_type,
        cy.year AS cycle_year,
        s.student_id AS student_id,
        i.group_ct_id,
        i.observations AS inscription_observations,
        g.name AS group_name
      FROM candidates c
      LEFT JOIN people p ON c.person_id = p.id
      LEFT JOIN centers ce ON c.center_id = ce.id
      LEFT JOIN careers ca ON c.career_id = ca.id
      LEFT JOIN cycles cy ON c.cycle_id = cy.id
      LEFT JOIN students s ON s.candidate_id = c.id
      LEFT JOIN inscriptions i ON i.student_id = s.student_id
      LEFT JOIN group_ct g ON g.id = i.group_ct_id;
    `;

    const { rows } = await pool.query(query);

    // 🔹 Mapear los resultados relevantes
    const mapped = rows.map(r => ({
      person_first_name: r.first_name ?? null,
      person_last_name: r.last_name ?? null,
      person_cui: r.cui ?? null,
      person_phone1: r.phone1 ?? null,
      person_religion: r.religion ?? null,
      person_carne: r.student_id ? String(r.student_id) : null, // ← Aquí lo asignamos correctamente
      center_name: r.center_name ?? null,
      career_name: r.career_name ?? null,
      career_code: r.career_code ?? 'No Asignado',
      career_type: r.career_type ?? null,
      cycle_year: r.cycle_year ?? null,
      group_ct_id: r.group_ct_id ?? null,
      group_name: r.group_name ?? 'No Asignado',
      inscription_observations: r.inscription_observations ?? null,
      student_id: r.student_id ?? null, // opcional, puedes eliminarlo si no lo necesitas
    }));

    // 🔹 Categorías
    const inserted = [];
    const duplicatesSame = [];
    const duplicatesDifferent = [];
    const sectionChanges = [];

    // 🔹 Procesamiento de cada candidato
    for (const candidate of mapped) {
      if (!candidate.person_carne) {
        continue;
      } // evitamos guardar si no tiene carne

      const existing = await studentSchema.findOne({ person_cui: candidate.person_cui });

      if (!existing) {
        const newStudent = new studentSchema(candidate);
        await newStudent.save();
        inserted.push(candidate);
      } else {
        const fieldsToCompare = [
          'person_first_name',
          'person_last_name',
          'person_phone1',
          'person_religion',
          'center_name',
          'career_name',
          'career_code',
          'career_type',
          'cycle_year',
        ];

        const areEqualBase = fieldsToCompare.every(
          field => (existing[field] || '') === (candidate[field] || '')
        );

        if (areEqualBase && existing.group_name === candidate.group_name) {
          duplicatesSame.push(candidate);
        } else if (areEqualBase && existing.group_name !== candidate.group_name) {
          const oldGroup = existing.group_name;
          existing.group_name = candidate.group_name;
          await existing.save();

          sectionChanges.push({
            cui: candidate.person_cui,
            old_group: oldGroup,
            new_group: candidate.group_name,
          });
        } else {
          duplicatesDifferent.push({
            existing: existing.toObject(),
            incoming: candidate,
          });
        }
      }
    }

    // 🔹 Respuesta JSON final
    res.json({
      message: 'Proceso completado',
      resumen: {
        guardados_correctamente: inserted.length,
        duplicados_iguales: duplicatesSame.length,
        cambios_de_seccion: sectionChanges.length,
        duplicados_diferentes: duplicatesDifferent.length,
      },
      detalles: {
        guardados: inserted,
        ya_existian: duplicatesSame,
        cambios_de_seccion: sectionChanges,
        cui_conflictivos: duplicatesDifferent,
      },
    });
  } catch (error) {
    console.error('Error al obtener candidatos:', error);
    res.status(500).json({ message: 'Error al obtener candidatos', error: error.message });
  }
};

// Obtener todos los estudiantes desde MongoDB
export const getStudentsFromMongo = async (req, res) => {
  try {
    const students = await studentSchema
      .find()
      .populate({
        path: 'preceptorId',
        select: 'name email',
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      students,
    });
  } catch (error) {
    console.error('Error al obtener estudiantes:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener los estudiantes desde MongoDB',
      error: error.message,
    });
  }
};

// Crear estudiante y guardarlo en MongoDB
export const createStudent = async (req, res) => {
  try {
    // --- 1️⃣ Asegurar que todos los campos existan ---
    const fields = [
      'person_first_name',
      'person_last_name',
      'person_cui',
      'person_phone1',
      'person_religion',
      'person_carne',
      'center_name',
      'career_name',
      'career_code',
      'career_type',
      'cycle_year',
      'group_name',
      'preceptorId',
    ];

    // Creamos un objeto base con null por defecto
    const studentData = {};
    for (const field of fields) {
      const value = req.body[field];
      // Si existe y es string → limpiar espacios
      studentData[field] = typeof value === 'string' ? value.trim() || null : (value ?? null);
    }

    // Si center_name viene vacío, asignar "KINAL"
    if (!studentData.center_name) {
      studentData.center_name = 'KINAL';
    }

    const student = await studentSchema.create(studentData);

    res.status(201).json({
      success: true,
      message: 'Estudiante creado correctamente',
      student,
    });
  } catch (error) {
    console.error('Error al crear estudiante:', error);
    res.status(500).json({
      success: false,
      message: 'Error al crear el estudiante en la base de datos',
      error: error.message,
    });
  }
};

// Asignar un preceptor a varios alumnos
export const assignPreceptorToStudents = async (req, res) => {
  try {
    const { studentIds: rawStudentIds, preceptorId } = req.body;
    let studentIds = rawStudentIds;

    if (!studentIds) {
      return res.status(400).json({
        success: false,
        message: 'Debe proporcionar la lista de IDs de estudiantes.',
      });
    }

    if (typeof studentIds === 'string') {
      studentIds = studentIds.split(',').map(id => id.trim());
    }

    if (!Array.isArray(studentIds) || studentIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Debe proporcionar una lista válida de IDs de estudiantes.',
      });
    }

    if (!preceptorId || !mongoose.Types.ObjectId.isValid(preceptorId)) {
      return res.status(400).json({
        success: false,
        message: 'Debe proporcionar un ID de preceptor válido.',
      });
    }

    const validIds = studentIds.filter(id => mongoose.Types.ObjectId.isValid(id));
    if (validIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Ninguno de los IDs de estudiantes es válido.',
      });
    }

    const preceptor = await userSchema.findById(preceptorId);
    if (!preceptor) {
      return res.status(404).json({
        success: false,
        message: 'El preceptor indicado no existe en la base de datos.',
      });
    }

    const previousStudents = await studentSchema.find(
      { _id: { $in: validIds } },
      { preceptorId: 1 }
    );

    const previousPreceptorIds = [
      ...new Set(
        previousStudents.map(s => s.preceptorId?.toString()).filter(id => id && id !== preceptorId)
      ),
    ];

    if (previousPreceptorIds.length > 0) {
      await userSchema.updateMany(
        { _id: { $in: previousPreceptorIds } },
        { $pull: { students: { $in: validIds } } }
      );
    }

    const studentResult = await studentSchema.updateMany(
      { _id: { $in: validIds } },
      { $set: { preceptorId } }
    );

    const preceptorUpdate = await userSchema.findByIdAndUpdate(
      preceptorId,
      { $addToSet: { students: { $each: validIds } } },
      { new: true }
    );

    return res.status(200).json({
      success: true,
      message: `Preceptor asignado correctamente a ${studentResult.modifiedCount} estudiante(s).`,
      updatedCount: studentResult.modifiedCount,
      preceptorAssigned: {
        id: preceptor._id,
        name: preceptor.name,
        email: preceptor.email,
        studentsCount: preceptorUpdate?.students?.length || 0,
      },
    });
  } catch (error) {
    console.error('Error al asignar preceptor a los estudiantes:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno al asignar el preceptor.',
      error: error.message,
    });
  }
};

export const assignPreceptorToStudentsExcel = async (req, res) => {
  const insertados = [];
  const duplicados = [];
  const errores = [];
  const notFoundStudents = [];
  const notFoundPreceptors = [];

  try {
    // Validar que se haya subido un archivo
    if (!req.file?.path) {
      return res.status(400).json({ success: false, message: 'No se subió ningún archivo' });
    }

    const workbook = xlsx.readFile(req.file.path);
    const sheetName = workbook.SheetNames[0];
    const sheet = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

    // ✅ Validar si el Excel viene vacío o sin columnas
    if (!sheet.length) {
      return res
        .status(400)
        .json({
          success: false,
          message: 'El archivo Excel está vacío o no contiene datos válidos',
        });
    }

    const requiredColumns = ['carne', 'preceptor_name'];
    const missingColumns = requiredColumns.filter(col => !Object.keys(sheet[0]).includes(col));
    if (missingColumns.length > 0) {
      return res.status(400).json({
        success: false,
        message: `El archivo Excel no contiene las columnas requeridas: ${missingColumns.join(', ')}`,
      });
    }

    // Procesar filas
    for (const row of sheet) {
      const carne = row['carne']?.toString().trim();
      const preceptorName = row['preceptor_name']?.toString().trim();

      const rowErrors = []; // <--- acumulador de errores por fila

      // Validar datos vacíos
      if (!carne || !preceptorName) {
        if (!carne) {
          rowErrors.push('Falta el carné del alumno');
        }
        if (!preceptorName) {
          rowErrors.push('Falta el nombre del preceptor');
        }
      }

      let student = null;
      let newPreceptor = null;

      // ✅ Validar si el alumno existe
      if (carne) {
        student = await studentSchema.findOne({ person_carne: carne });
        if (!student) {
          notFoundStudents.push(carne);
          rowErrors.push(`No se encontró alumno con carné ${carne}`);
        }
      }

      // ✅ Validar si el preceptor existe
      if (preceptorName) {
        newPreceptor = await userSchema.findOne({ name: preceptorName });
        if (!newPreceptor) {
          notFoundPreceptors.push(preceptorName);
          rowErrors.push(`No se encontró preceptor con nombre ${preceptorName}`);
        }
      }

      // Si hay errores, guardar en la lista de errores y continuar
      if (rowErrors.length > 0) {
        errores.push({
          carne: carne || 'N/A',
          message: rowErrors.join(' | '), // 👈 los une en una sola cadena
        });
        continue;
      }

      // Validar duplicados
      if (student.preceptorId) {
        const currentPreceptor = await userSchema.findById(student.preceptorId);

        if (currentPreceptor && currentPreceptor._id.equals(newPreceptor._id)) {
          duplicados.push({
            carne,
            message: `El alumno ${student.person_first_name} ${student.person_last_name} ya está asignado al preceptor ${newPreceptor.name}`,
          });
          continue;
        }

        if (currentPreceptor) {
          currentPreceptor.students = currentPreceptor.students.filter(
            sId => !sId.equals(student._id)
          );
          await currentPreceptor.save();
        }
      }

      // Asignar nuevo preceptor
      student.preceptorId = newPreceptor._id;
      await student.save();

      if (!newPreceptor.students.includes(student._id)) {
        newPreceptor.students.push(student._id);
        await newPreceptor.save();
      }

      insertados.push({
        carne,
        message: `Preceptor ${newPreceptor.name} asignado a ${student.person_first_name} ${student.person_last_name}`,
      });
    }

    // Eliminar archivo temporal
    if (fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    // Resumen final
    return res.status(201).json({
      success: true,
      message: 'Asignación completada',
      totalImportados: insertados.length,
      totalDuplicados: duplicados.length,
      totalErrores: errores.length,
      alumnosNoEncontrados: [...new Set(notFoundStudents)],
      preceptoresNoEncontrados: [...new Set(notFoundPreceptors)],
      insertados,
      duplicados,
      errores,
    });
  } catch (error) {
    console.error('Error al asignar preceptores:', error);
    return res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message,
    });
  } finally {
    // Limpieza de seguridad adicional
    if (req?.file?.path && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
  }
};
