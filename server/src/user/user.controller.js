import User from './user.model.js';
import Role from '../role/role.model.js';
import PreceptorType from '../preceptorType/preceptorType.model.js';
import argon2 from 'argon2';
import xlsx from 'xlsx';
import fs from 'fs';

// Crear usuario
export const createUser = async (req, res) => {
  try {
    const { name, email, password, roleId, preceptorTypeId } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email y password son obligatorios' });
    }

    // Hashear la contraseña con Argon2
    const hashedPassword = await argon2.hash(password);

    const newUser = new User({
      name,
      email,
      passwordHash: hashedPassword,
      roleId,
      preceptorTypeId,
    });

    await newUser.save();

    res.status(201).json({
      message: 'Usuario creado exitosamente',
      user: newUser,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al crear el usuario', error });
  }
};

export const createUserbyCode = async (req, res) => {
  try {
    const { name, code, roleId, preceptorTypeId } = req.body;

    if (!name || !code || !preceptorTypeId) {
      return res
        .status(400)
        .json({ message: 'Nombre, Codigo y Tipo de Preceptor son obligatorios' });
    }

    // Hashear la contraseña con Argon2

    const newUser = new User({
      name,
      code,
      roleId,
      preceptorTypeId,
    });

    await newUser.save();

    res.status(201).json({
      message: 'Usuario creado exitosamente',
      user: newUser,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al crear el usuario', error });
  }
};
// Obtener listas para selects
// Obtener solo Roles
export const getRoles = async (req, res) => {
  try {
    const roles = await Role.find({}, '_id name');
    res.status(200).json({ roles });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Error al obtener los roles para el select',
      error,
    });
  }
};

// Obtener solo PreceptorTypes
export const getPreceptorTypes = async (req, res) => {
  try {
    const preceptorTypes = await PreceptorType.find({}, '_id name');
    res.status(200).json({ preceptorTypes });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Error al obtener los tipos de preceptor para el select',
      error,
    });
  }
};

export const getPreceptors = async (req, res) => {
  try {
    // Buscar el rol "preceptor"
    const role = await Role.findOne({ name: 'preceptor' });

    if (!role) {
      return res.status(404).json({
        success: false,
        message: 'No existe el rol "preceptor" en la base de datos.',
      });
    }

    // Buscar usuarios con ese roleId
    const preceptors = await User.find({ roleId: role._id })
      .populate('roleId', 'name description')
      .populate('preceptorTypeId', 'name description')
      .select('-passwordHash'); // Excluye el hash por seguridad

    if (preceptors.length === 0) {
      return res.status(200).json({
        success: true,
        message: 'No hay usuarios con rol "preceptor".',
        data: [],
      });
    }

    res.status(200).json({
      success: true,
      message: 'Lista de usuarios con rol "preceptor" obtenida correctamente.',
      total: preceptors.length,
      data: preceptors,
    });
  } catch (error) {
    console.error('Error al obtener preceptores:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener los usuarios con rol "preceptor".',
      error: error.message,
    });
  }
};

export const importPreceptorsFromExcel = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Debe subir un archivo Excel.' });
    }

    const role = await Role.findOne({ name: 'preceptor' });
    if (!role) {
      fs.unlinkSync(req.file.path);
      return res.status(404).json({
        success: false,
        message: 'No existe el rol "preceptor" en la base de datos.',
      });
    }

    const workbook = xlsx.readFile(req.file.path);
    const sheetName = workbook.SheetNames[0];
    const sheetData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

    if (!sheetData.length) {
      fs.unlinkSync(req.file.path);
      return res.status(400).json({ success: false, message: 'El archivo Excel está vacío.' });
    }

    const inserted = [];
    const duplicates = [];
    const notFoundTypes = [];
    const errors = [];

    for (let i = 0; i < sheetData.length; i++) {
      const row = sheetData[i];
      const { name, email, password, preceptorTypeName, code } = row; // ahora también leemos "code"

      try {
        if (!name) {
          errors.push(`Fila ${i + 2}: Falta el nombre del usuario.`);
          continue;
        }

        const isEmailMode = email && password;
        const isCodeMode = code && !email && !password;

        if (!isEmailMode && !isCodeMode) {
          errors.push(`Fila ${i + 2}: Debe contener correo y contraseña, o un código (token).`);
          continue;
        }
        let preceptorTypeId = null;
        if (preceptorTypeName) {
          const type = await PreceptorType.findOne({
            name: { $regex: new RegExp(`^${preceptorTypeName}$`, 'i') },
          });
          if (type) {
            preceptorTypeId = type._id;
          } else {
            notFoundTypes.push(preceptorTypeName);
          }
        }

        let existing = null;
        if (isEmailMode) {
          // Se valida correo solo si existe y no está vacío
          if (email && email.trim() !== '') {
            existing = await User.findOne({ email: email.trim() });
          }
        } else if (isCodeMode) {
          existing = await User.findOne({ code: String(code).trim() });
        }

        if (existing) {
          duplicates.push(isEmailMode ? `Email: ${email}` : `Código: ${code}`);
          continue;
        }
        const newUserData = {
          name: name.trim(),
          roleId: role._id,
          preceptorTypeId,
        };

        if (isEmailMode) {
          const passwordStr = String(password).trim();
          if (passwordStr.length < 4) {
            errors.push(`Fila ${i + 2}: La contraseña debe tener al menos 4 caracteres.`);
            continue;
          }

          const hashedPassword = await argon2.hash(passwordStr);
          newUserData.email = email.trim();
          newUserData.passwordHash = hashedPassword;
        } else if (isCodeMode) {
          newUserData.code = String(code).trim();
        }

        const newUser = new User(newUserData);
        await newUser.save();

        inserted.push(isEmailMode ? email : code);
      } catch (errFila) {
        errors.push(`Fila ${i + 2}: Error al procesar (${errFila.message}).`);
      }
    }

    fs.unlinkSync(req.file.path);

    res.status(201).json({
      success: true,
      message: 'Importación completada',
      totalImportados: inserted.length,
      totalDuplicados: duplicates.length,
      totalErrores: errors.length,
      tiposNoEncontrados: [...new Set(notFoundTypes)],
      insertados: inserted,
      duplicados: duplicates,
      errores: errors,
    });
  } catch (error) {
    console.error('Error al importar preceptores:', error);

    // Intentar eliminar el archivo temporal de forma asíncrona si existe
    (async () => {
      try {
        if (req && req.file && req.file.path) {
          await fs.promises.unlink(req.file.path);
          console.log('Archivo temporal eliminado:', req.file.path);
        }
      } catch (unlinkErr) {
        console.error('Error al eliminar archivo temporal:', unlinkErr);
      }
    })();

    res.status(500).json({
      success: false,
      message: 'Error al importar preceptores',
      error: error.message,
    });
  }
};
