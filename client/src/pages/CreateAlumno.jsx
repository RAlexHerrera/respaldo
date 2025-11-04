// src/pages/CreateAlumnoPage.jsx
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { useCreateAlumno } from '../hooks/uesCreateAlumno';

export const CreateAlumnoPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Preceptorías | Crear Alumno';
  }, []);

  const {
    personFirstName,
    setPersonFirstName,
    personLastName,
    setPersonLastName,
    personReligion,
    setPersonReligion,
    personCarne,
    setPersonCarne, // ✅ nuevo campo
    careerName,
    setCareerName,
    careerCode,
    setCareerCode,
    cycleYear,
    setCycleYear,
    groupName,
    setGroupName,
    error,
    success,
    handleSubmit,
  } = useCreateAlumno();

  useEffect(() => {
    if (success) {
      const timeout = setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
      return () => clearTimeout(timeout);
    }
  }, [success, navigate]);

  return (
    <Layout>
      <div className="mx-auto max-w-md">
        <div className="rounded-xl bg-white p-8 shadow-lg">
          <h2 className="mb-6 text-3xl font-bold text-orange-500">Crear Alumno</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="rounded bg-red-100 p-2 text-red-700">{error}</div>}
            {success && <div className="rounded bg-green-100 p-2 text-green-700">{success}</div>}

            <div>
              <label className="block text-sm text-black">Nombres *</label>
              <input
                type="text"
                className="w-full rounded border p-2 text-black"
                value={personFirstName}
                onChange={e => setPersonFirstName(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm text-black">Apellidos *</label>
              <input
                type="text"
                className="w-full rounded border p-2 text-black"
                value={personLastName}
                onChange={e => setPersonLastName(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm text-black">Religión *</label>
              <input
                type="text"
                className="w-full rounded border p-2 text-black"
                value={personReligion}
                onChange={e => setPersonReligion(e.target.value)}
                required
              />
            </div>

            {/* ✅ Nuevo campo obligatorio: Carné */}
            <div>
              <label className="block text-sm text-black">Carné *</label>
              <input
                type="text"
                className="w-full rounded border p-2 text-black"
                value={personCarne}
                onChange={e => setPersonCarne(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm text-black">Carrera *</label>
              <input
                type="text"
                className="w-full rounded border p-2 text-black"
                value={careerName}
                onChange={e => setCareerName(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm text-black">Código de Carrera *</label>
              <input
                type="text"
                className="w-full rounded border p-2 text-black"
                value={careerCode}
                onChange={e => setCareerCode(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm text-black">Año del Ciclo *</label>
              <input
                type="number"
                min="1900"
                max="2100"
                className="w-full rounded border p-2 text-black"
                value={cycleYear}
                onChange={e => setCycleYear(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm text-black">Sección / Grupo *</label>
              <input
                type="text"
                className="w-full rounded border p-2 text-black"
                value={groupName}
                onChange={e => setGroupName(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full rounded bg-orange-500 px-4 py-2 text-white transition-colors hover:bg-orange-600"
            >
              Guardar Alumno
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
};
