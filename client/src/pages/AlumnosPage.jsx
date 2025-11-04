import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import DataTable from 'react-data-table-component';
import { useStudents } from '../hooks/useAlumnosPage';

const columns = [
  { name: 'Nombre', selector: row => row.person_first_name, sortable: true },
  { name: 'Apellido', selector: row => row.person_last_name, sortable: true },
  { name: 'Religión', selector: row => row.person_religion, sortable: true },
  { name: 'Sección', selector: row => row.group_name, sortable: true },
];

const customStyles = {
  headCells: {
    style: {
      backgroundColor: '#F97316',
      color: 'white',
      fontWeight: 'bold',
      fontSize: '15px',
    },
  },
  rows: {
    style: {
      fontSize: '14px',
      '&:hover': {
        backgroundColor: '#FFF7ED',
      },
    },
  },
  pagination: {
    style: {
      backgroundColor: '#fff',
      color: '#000',
      fontSize: '14px',
      minHeight: '56px',
    },
  },
};

export const AlumnosPage = () => {
  const { students, loading, error } = useStudents();
  const [filterData, setFilterData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (students) setFilterData(students);
  }, [students]);

  const handleFilter = e => {
    const valor = e.target.value.toLowerCase();
    const filtrados = students.filter(d =>
      Object.values(d).some(field => field && String(field).toLowerCase().includes(valor))
    );
    setFilterData(filtrados);
  };

  return (
    <Layout>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-3xl font-bold text-orange-500">Alumnos desde Mongo</h2>

        {/* ✅ Botón para ir a la creación de alumno */}
        <button
          onClick={() => navigate('/CreateStudent')}
          className="rounded bg-orange-500 px-4 py-2 text-white transition-colors hover:bg-orange-600"
        >
          + Crear Alumno
        </button>
      </div>

      {loading && <p className="text-gray-500">Cargando alumnos...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}

      {!loading && !error && (
        <>
          <div className="mb-4">
            <input
              type="text"
              placeholder="🔍 Buscar..."
              className="w-72 rounded-lg border border-gray-300 px-4 py-2 text-black shadow-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
              onChange={handleFilter}
            />
          </div>

          <div style={{ width: '800px', margin: '0 auto' }}>
            <DataTable
              columns={columns}
              data={filterData}
              keyField="_id"
              pagination
              highlightOnHover
              pointerOnHover
              fixedHeader
              customStyles={customStyles}
            />
          </div>
        </>
      )}
    </Layout>
  );
};
