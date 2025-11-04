import Role from './role.model.js';

// Crear un nuevo rol
export const createRole = async (req, res) => {
  try {
    const { name, description, status } = req.body;

    // Validar que el nombre no exista ya
    const existingRole = await Role.findOne({ name });
    if (existingRole) {
      return res.status(400).json({
        message: `El rol "${name}" ya existe`,
      });
    }

    // Crear y guardar el nuevo rol
    const role = new Role({
      name,
      description: description || '',
      status: status ?? true,
    });

    await role.save();

    res.status(201).json({
      message: 'Rol creado exitosamente',
      role,
    });
  } catch (error) {
    console.error('Error al crear rol:', error);
    res.status(500).json({
      message: 'Error interno del servidor',
      error,
    });
  }
};
