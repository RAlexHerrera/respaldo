import { useEffect, useState } from 'react';
import { getPreceptors, uploadPreceptorsExcel } from '../services/apiService';

export const usePreceptorsPage = () => {
  const [preceptors, setPreceptors] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const fetchPreceptors = async () => {
    try {
      setLoading(true);
      const res = await getPreceptors();

      if (res.success) {
        const filtered = (res.preceptors || []).map(p => ({
          name: p.name,
          email: p.email || '-',
          role: p.roleId?.name || '-',
          preceptorType: p.preceptorTypeId?.name || '-',
          createdAt: new Date(p.createdAt).toLocaleDateString(),
        }));

        setPreceptors(filtered);
      } else {
        setError(res.message || 'Error al obtener preceptores');
      }
    } catch (err) {
      setError(`Error al obtener preceptores: ${err.message || err}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPreceptors();
  }, []);

  const handleUploadExcel = async file => {
    if (!file) return;
    setUploading(true);
    try {
      const res = await uploadPreceptorsExcel(file);
      if (res.success) {
        let msg = `Importados: ${res.totalImportados}\nDuplicados: ${res.totalDuplicados}`;
        if (res.errores?.length) msg += `\nErrores:\n- ${res.errores.join('\n- ')}`;
        if (res.tiposNoEncontrados?.length)
          msg += `\nTipos no encontrados: ${res.tiposNoEncontrados.join(', ')}`;
        alert(msg);
        await fetchPreceptors();
      } else {
        alert(`${res.message}\n${res.error || ''}`);
      }
    } catch (err) {
      alert('Error al subir el archivo: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  return { preceptors, error, loading, uploading, handleUploadExcel };
};
