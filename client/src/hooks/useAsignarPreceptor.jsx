import { useEffect, useState } from 'react';
import { getStudents, uploadPreceptorsExcel } from '../services/apiService';

export const useStudentsPreceptor = () => {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await getStudents();

        if (res.success) {
          const filtered = res.students.map(s => ({
            _id: s._id,
            person_first_name: s.person_first_name,
            person_last_name: s.person_last_name,
            person_carne: s.person_carne,
            person_religion: s.person_religion || '-',
            group_name: s.group_name || '-',
            preceptorId: s.preceptorId || '-',
          }));

          setStudents(filtered);
        } else {
          setError(res.message || 'Error al obtener alumnos');
        }
      } catch (err) {
        setError(`Error al obtener alumnos: ${err.message || err}`);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const uploadExcel = async file => {
    return await uploadPreceptorsExcel(file);
  };

  return { students, error, loading, uploadExcel };
};
