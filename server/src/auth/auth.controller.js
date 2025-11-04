import argon2 from 'argon2';
import jwt from 'jsonwebtoken';
import User from '../user/user.model.js';

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validar campos
    if (!email || !password) {
      return res.status(400).json({ message: 'Por favor, complete todos los campos.' });
    }

    // Buscar usuario
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado.' });
    }

    // Verificar contraseña con argon2
    const isMatch = await argon2.verify(user.passwordHash, password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Contraseña incorrecta.' });
    }

    // Generar token JWT
    const token = jwt.sign({ uid: user._id, role: user.roleId }, process.env.JWT_SECRET, {
      expiresIn: '4h',
    });

    // Respuesta
    res.status(200).json({
      message: 'Inicio de sesión exitoso',
      token,
      user: {
        uid: user._id,
        name: user.name,
        email: user.email,
        roleId: user.roleId,
      },
    });
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

// 🔹 Nuevo: Login usando solamente el CODE
export const loginByCode = async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({ message: 'Debe proporcionar el código.' });
    }

    const user = await User.findOne({ code });
    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado con ese código.' });
    }

    // Generar token (igual que en login normal)
    const token = jwt.sign({ uid: user._id, role: user.roleId }, process.env.JWT_SECRET, {
      expiresIn: '4h',
    });

    res.status(200).json({
      message: 'Inicio de sesión exitoso con código',
      token,
      user: {
        uid: user._id,
        name: user.name,
        code: user.code,
        roleId: user.roleId,
      },
    });
  } catch (error) {
    console.error('Error en loginByCode:', error);
    res.status(500).json({ message: 'Error en el servidor' });
  }
};
