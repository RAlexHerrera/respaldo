import { useState, useEffect, useRef } from 'react';
import DataTable from 'react-data-table-component';
import { Layout } from '../components/layout/Layout';
import {
  getPreceptors,
  assignPreceptorToStudents,
  assignPreceptorToStudentsExcel,
} from '../services/apiService';
import { useStudentsPreceptor } from '../hooks/useAsignarPreceptor';

export const AsignarPreceptorPage = () => {
  const { students, loading, error } = useStudentsPreceptor();
  const [filterData, setFilterData] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [showSelected, setShowSelected] = useState(false);
  const [preceptors, setPreceptors] = useState([]);
  const [selectedPreceptor, setSelectedPreceptor] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    const fetchPreceptors = async () => {
      const res = await getPreceptors();
      if (res.success) setPreceptors(res.preceptors);
    };
    fetchPreceptors();
  }, []);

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

  const handleSelectedChange = state => setSelectedRows(state.selectedRows);
  const toggleShowSelected = () => setShowSelected(!showSelected);
  const dataToShow = showSelected ? selectedRows : filterData;

  const handleAssignPreceptor = async () => {
    if (!selectedPreceptor) {
      setModalMessage('⚠️ Por favor selecciona un preceptor.');
      setModalOpen(true);
      return;
    }
    if (selectedRows.length === 0) {
      setModalMessage('⚠️ Debes seleccionar al menos un alumno.');
      setModalOpen(true);
      return;
    }

    const confirmMsg = `¿Asignar a ${selectedRows.length} alumno(s) el preceptor seleccionado?`;
    if (!window.confirm(confirmMsg)) return;

    try {
      const studentIds = selectedRows.map(s => s._id);
      const res = await assignPreceptorToStudents(studentIds, selectedPreceptor);

      setModalMessage(
        res.success ? '✅ Preceptor asignado exitosamente.' : `❌ Error: ${res.message}`
      );
      setModalOpen(true);
    } catch (err) {
      setModalMessage('❌ Error al asignar preceptor: ' + err.message);
      setModalOpen(true);
    }
  };

  const handleUploadExcel = async e => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await assignPreceptorToStudentsExcel(formData);

      if (res.success) {
        let message = `✅ Asignación completada\n\n`;
        message += `Total importados: ${res.totalImportados}\n`;
        message += `Duplicados: ${res.totalDuplicados}\n`;
        message += `Errores: ${res.totalErrores}\n\n`;

        if (res.insertados?.length) {
          message += '🟢 Insertados:\n';
          res.insertados.forEach(r => {
            message += ` - ${r.carne}: ${r.message}\n`;
          });
          message += '\n';
        }

        if (res.duplicados?.length) {
          message += '🟡 Duplicados:\n';
          res.duplicados.forEach(r => {
            message += ` - ${r.carne}: ${r.message}\n`;
          });
          message += '\n';
        }

        if (res.errores?.length) {
          message += '🔴 Errores:\n';
          res.errores.forEach(r => {
            message += ` - ${r.carne}: ${r.message}\n`;
          });
        }

        setModalMessage(message);
      } else {
        setModalMessage(`❌ Error al importar: ${res.message}`);
      }
      setModalOpen(true);
    } catch (err) {
      setModalMessage('❌ Error al subir el archivo: ' + err.message);
      setModalOpen(true);
    } finally {
      e.target.value = '';
    }
  };

  const columns = [
    { name: 'Carne', selector: row => row.person_carne, sortable: true },
    { name: 'Nombre', selector: row => row.person_first_name, sortable: true },
    { name: 'Apellido', selector: row => row.person_last_name, sortable: true },
    { name: 'Religión', selector: row => row.person_religion, sortable: true },
    { name: 'Sección', selector: row => row.group_name, sortable: true },
    {
      name: 'Preceptor',
      selector: row => (row.preceptorId?.name ? row.preceptorId.name : '-'),
      sortable: true,
    },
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
        '&:hover': { backgroundColor: '#FFF7ED' },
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

  return (
    <Layout>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-3xl font-bold text-orange-500">Asignar Preceptor</h2>
      </div>

      {loading && <p className="text-gray-500">Cargando alumnos...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && (
        <>
          <div className="mb-4 flex items-center gap-4">
            <input
              type="text"
              placeholder="🔍 Buscar alumno..."
              className="w-72 rounded-lg border border-gray-300 px-4 py-2 text-black shadow-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
              onChange={handleFilter}
            />

            <button
              onClick={toggleShowSelected}
              className={`rounded px-4 py-2 font-semibold transition-colors ${
                showSelected
                  ? 'bg-orange-700 text-white hover:bg-orange-800'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {showSelected ? 'Ver todos' : 'Ver seleccionados'}
            </button>

            <select
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-800 shadow-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
              value={selectedPreceptor}
              onChange={e => setSelectedPreceptor(e.target.value)}
            >
              <option value="">Seleccionar preceptor...</option>
              {preceptors.map(p => (
                <option key={p._id} value={p._id}>
                  {p.name}
                </option>
              ))}
            </select>

            <button
              onClick={handleAssignPreceptor}
              className="rounded bg-orange-500 px-4 py-2 text-white hover:bg-orange-600"
            >
              Asignar
            </button>

            {/* 📁 Botón de subir Excel */}
            <button
              onClick={() => fileInputRef.current.click()}
              className="rounded bg-green-500 px-4 py-2 text-white hover:bg-green-600"
            >
              Cargar Excel
            </button>
            <input
              type="file"
              ref={fileInputRef}
              accept=".xlsx, .xls"
              onChange={handleUploadExcel}
              className="hidden"
            />
          </div>

          <div style={{ width: '900px', margin: '0 auto' }}>
            <DataTable
              columns={columns}
              data={dataToShow}
              keyField="_id"
              pagination
              selectableRows
              onSelectedRowsChange={handleSelectedChange}
              highlightOnHover
              pointerOnHover
              fixedHeader
              customStyles={customStyles}
              noDataComponent="No se encontraron alumnos"
            />
          </div>

          {selectedRows.length > 0 && (
            <p className="mt-4 text-center text-sm text-gray-600">
              {selectedRows.length} alumno(s) seleccionados
            </p>
          )}
        </>
      )}

      {/* Modal de mensajes */}
      {modalOpen && (
        <div className="bg-opacity-40 fixed inset-0 z-50 flex items-center justify-center bg-black">
          <div className="max-h-[80vh] w-[90%] max-w-lg overflow-y-auto rounded-lg bg-white p-6 whitespace-pre-wrap shadow-lg">
            <h3 className="mb-2 text-xl font-semibold text-orange-500">Resultado</h3>
            <p className="text-sm leading-relaxed text-gray-800">{modalMessage}</p>
            <div className="mt-4 text-right">
              <button
                onClick={() => {
                  setModalOpen(false);
                  window.location.reload(); // refrescar tabla al cerrar
                }}
                className="rounded bg-orange-500 px-4 py-2 text-white hover:bg-orange-600"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};
