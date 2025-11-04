import axios from 'axios';

// ============================
// Métodos del servicio
// ============================

const apiClient = axios.create({
  baseURL: `http://localhost:5001/api/v1`,
  timeout: 5000,
});

export const checkHealth = async () => {
  try {
    const response = await apiClient.get(`/health`);
    return response.data;
  } catch (e) {
    return {
      error: true,
      message: e.response?.data,
    };
  }
};

export const ping = async () => {
  try {
    const response = await apiClient.get(`/health/ping`);
    return response.data;
  } catch (e) {
    return {
      error: true,
      message: e.response?.data,
    };
  }
};

export const getRoles = async () => {
  try {
    const response = await apiClient.get(`/health/roles`);
    return response.data;
  } catch (e) {
    return {
      error: true,
      message: e.response?.data?.message || 'Error al obtener los roles',
    };
  }
};

export const login = async (email, password) => {
  try {
    const response = await apiClient.post(`/auth/login`, { email, password });
    return response.data;
  } catch (e) {
    return { success: false, message: e.response?.data?.message || 'Error al iniciar sesión' };
  }
};

export const loginByCode = async code => {
  try {
    const response = await apiClient.post(`/auth/loginByCode`, { code });
    return response.data;
  } catch (e) {
    return {
      success: false,
      message: e.response?.data?.message || 'Error al iniciar sesión con código',
    };
  }
};

export const createRol = async rolData => {
  try {
    const response = await apiClient.post(`/roles/createRol`, rolData);
    return response.data;
  } catch (e) {
    return { success: false, message: e.response?.data?.message || 'Error al crear rol' };
  }
};

export const createPreceptorType = async data => {
  try {
    const response = await apiClient.post(`/preceptorType/createPreceptorType`, data);
    return { success: true, ...response.data };
  } catch (e) {
    return {
      success: false,
      message: e.response?.data?.message || 'Error al crear tipo de preceptor',
    };
  }
};

export const createUser = async data => {
  try {
    const response = await apiClient.post(`/user/createUser`, data);
    return { success: true, ...response.data };
  } catch (e) {
    return { success: false, message: e.response?.data?.message || 'Error al crear usuario' };
  }
};

export const createUserbyCode = async data => {
  try {
    const response = await apiClient.post(`/user/CreateUserbyCode`, data);
    return { success: true, ...response.data };
  } catch (e) {
    return {
      success: false,
      message: e.response?.data?.message || 'Error al crear usuario con código',
    };
  }
};

export const getRolesSelect = async () => {
  try {
    const response = await apiClient.get(`/user/getRoles`);
    return { success: true, roles: response.data.roles || [] };
  } catch (e) {
    return { success: false, message: e.response?.data?.message || 'Error al obtener roles' };
  }
};

export const getPreceptorTypesSelect = async () => {
  try {
    const response = await apiClient.get(`/user/getPreceptorTypes`);
    return { success: true, preceptorTypes: response.data.preceptorTypes || [] };
  } catch (e) {
    return {
      success: false,
      message: e.response?.data?.message || 'Error al obtener tipos de preceptor',
    };
  }
};

export const getStudents = async () => {
  try {
    const response = await apiClient.get(`/alumnos/getstudents`);

    // Si la API devuelve directamente un array:
    const students = Array.isArray(response.data) ? response.data : response.data.students || [];

    return { success: true, students };
  } catch (e) {
    return {
      success: false,
      message: e.response?.data?.message || 'Error al obtener los alumnos',
    };
  }
};

export const createStudent = async studentData => {
  try {
    const response = await apiClient.post(`/alumnos/students`, studentData);
    return {
      success: true,
      message: response.data.message || 'Estudiante creado correctamente',
      student: response.data.student,
    };
  } catch (e) {
    return {
      success: false,
      message: e.response?.data?.message || 'Error al crear el estudiante',
    };
  }
};

export const getPreceptors = async () => {
  try {
    const response = await apiClient.get(`/user/getPreceptors`);
    return {
      success: response.data.success,
      preceptors: response.data.data || [], // ✅ corregido aquí
      message: response.data.message || 'Preceptores obtenidos correctamente',
    };
  } catch (e) {
    return {
      success: false,
      message: e.response?.data?.message || 'Error al obtener los preceptores',
    };
  }
};

export const assignPreceptorToStudents = async (studentIds, preceptorId) => {
  try {
    const res = await apiClient.post('/alumnos/assign-preceptor', {
      studentIds,
      preceptorId,
    });
    return res.data;
  } catch (err) {
    return {
      success: false,
      message: err.response?.data?.message || err.message,
    };
  }
};

export const uploadPreceptorsExcel = async file => {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const response = await apiClient.post(`/user/importPreceptors`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    return { success: true, ...response.data };
  } catch (e) {
    return {
      success: false,
      message: e.response?.data?.message || 'Error al subir el archivo Excel',
      error: e.response?.data?.error || e.message,
    };
  }
};

export const assignPreceptorToStudentsExcel = async formData => {
  try {
    const response = await apiClient.put('/alumnos/assign-preceptor-excel', formData);
    return { success: true, ...response.data };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || 'Error al asignar preceptores con Excel',
      error: error.response?.data?.error || error.message,
    };
  }
};
