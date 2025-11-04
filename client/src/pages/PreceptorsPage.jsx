import { useState, useEffect, useRef } from 'react';
import { Layout } from '../components/layout/Layout';
import DataTable from 'react-data-table-component';
import { usePreceptorsPage } from '../hooks/usePreceptorsPage';

const columns = [
  { name: 'Nombre', selector: row => row.name, sortable: true },
  { name: 'Correo', selector: row => row.email, sortable: true },
  { name: 'Rol', selector: row => row.role, sortable: true },
  { name: 'Tipo de Preceptor', selector: row => row.preceptorType, sortable: true },
  { name: 'Fecha Creación', selector: row => row.createdAt, sortable: true },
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

export const PreceptorsPage = () => {
  const { preceptors, loading, error, uploading, handleUploadExcel } = usePreceptorsPage();
  const [filterData, setFilterData] = useState([]);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (preceptors) setFilterData(preceptors);
  }, [preceptors]);

  const handleFilter = e => {
    const valor = e.target.value.toLowerCase();
    const filtrados = preceptors.filter(d =>
      Object.values(d).some(field => field && String(field).toLowerCase().includes(valor))
    );
    setFilterData(filtrados);
  };

  const handleFileChange = async e => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      await handleUploadExcel(file);
    } finally {
      // Limpiar input siempre
      e.target.value = '';
    }
  };

  return (
    <Layout>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-3xl font-bold text-orange-500">Preceptores</h2>

        <div>
          <input
            type="file"
            accept=".xlsx,.xls"
            ref={fileInputRef}
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
          <button
            onClick={() => fileInputRef.current.click()}
            className="rounded-lg bg-orange-500 px-4 py-2 font-semibold text-white shadow hover:bg-orange-600"
            disabled={uploading}
          >
            {uploading ? 'Procesando...' : 'Subir Excel'}
          </button>
        </div>
      </div>

      {loading && <p className="text-gray-500">Cargando preceptores...</p>}
      {error && <p className="text-red-500">{error}</p>}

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

          <div style={{ width: '900px', margin: '0 auto' }}>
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
