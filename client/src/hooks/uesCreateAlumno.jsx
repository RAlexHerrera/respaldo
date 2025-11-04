// src/hooks/useCreateAlumno.js
import { useState } from 'react';
import { createStudent } from '../services/apiService';

export const useCreateAlumno = () => {
  const [personFirstName, setPersonFirstName] = useState('');
  const [personLastName, setPersonLastName] = useState('');
  const [personReligion, setPersonReligion] = useState('');
  const [personCarne, setPersonCarne] = useState(''); // ✅ nuevo campo obligatorio
  const [careerName, setCareerName] = useState('');
  const [careerCode, setCareerCode] = useState('');
  const [cycleYear, setCycleYear] = useState('');
  const [groupName, setGroupName] = useState('');

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // ✅ Validar todos los campos obligatorios
    if (
      !personFirstName ||
      !personLastName ||
      !personReligion ||
      !personCarne ||
      !careerName ||
      !careerCode ||
      !cycleYear ||
      !groupName
    ) {
      setError('Por favor, complete todos los campos obligatorios.');
      return;
    }

    // ✅ Armar el objeto con los nombres exactos del backend
    const alumnoData = {
      person_first_name: personFirstName,
      person_last_name: personLastName,
      person_religion: personReligion,
      person_carne: personCarne,
      career_name: careerName,
      career_code: careerCode,
      cycle_year: parseInt(cycleYear, 10),
      group_name: groupName,
    };

    const res = await createStudent(alumnoData);

    if (res.success) {
      setSuccess('Alumno creado correctamente');
      // Limpiar campos
      setPersonFirstName('');
      setPersonLastName('');
      setPersonReligion('');
      setPersonCarne('');
      setCareerName('');
      setCareerCode('');
      setCycleYear('');
      setGroupName('');
    } else {
      setError(res.message || 'Error al crear el alumno');
    }
  };

  return {
    personFirstName,
    setPersonFirstName,
    personLastName,
    setPersonLastName,
    personReligion,
    setPersonReligion,
    personCarne,
    setPersonCarne, // ✅ incluir en el return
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
  };
};
