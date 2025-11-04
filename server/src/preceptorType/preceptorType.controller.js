import PreceptorType from './preceptorType.model.js';

export const createPreceptorType = async (req, res) => {
  try {
    const { name, description } = req.body;

    // Validación básica
    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: 'El nombre del tipo de preceptor es obligatorio',
      });
    }

    // Crear nuevo tipo de preceptor
    const newPreceptorType = await PreceptorType.create({
      name: name.trim(),
      description: description?.trim() || '',
    });

    res.status(201).json({
      success: true,
      message: 'Tipo de preceptor creado exitosamente',
      preceptorType: newPreceptorType,
    });
  } catch (error) {
    console.error('Error al crear tipo de preceptor:', error);
    res.status(500).json({
      success: false,
      message: 'Error en el servidor',
    });
  }
};
