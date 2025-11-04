import { useEffect, useState } from 'react';
import { getStudents } from '../services/apiService';

export const useStudents = () => {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await getStudents();

        if (res.success) {
          // Filtramos solo los campos que necesitamos
          const filtered = res.students.map(s => ({
            person_first_name: s.person_first_name,
            person_last_name: s.person_last_name,
            person_religion: s.person_religion || '-',
            group_name: s.group_name || '-',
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

  return { students, error, loading };
};
