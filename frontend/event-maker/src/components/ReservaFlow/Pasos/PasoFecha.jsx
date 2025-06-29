import React, { useState } from 'react';

function PasoFecha({ avanzar, actualizar, datos }) {
  const [fecha, setFecha] = useState(datos.fecha);
  const [horaInicio, setHoraInicio] = useState(datos.horaInicio);
  const [horaFin, setHoraFin] = useState(datos.horaFin);

  const handleNext = () => {
    if (!fecha || !horaInicio || !horaFin) {
      alert("Complete todos los campos");
      return;
    }
    actualizar({ fecha, horaInicio, horaFin });
    avanzar();
  };

  return (
    <div>
      <h4>Abril 2025</h4>
      <input type="date" value={fecha} onChange={e => setFecha(e.target.value)} />

      <label>Hora inicio</label>
      <select value={horaInicio} onChange={e => setHoraInicio(e.target.value)}>
        <option value="">Escoja hora</option>
        <option value="10:00">10:00 a.m</option>
        <option value="13:00">1:00 p.m</option>
      </select>

      <label>Hora fin</label>
      <select value={horaFin} onChange={e => setHoraFin(e.target.value)}>
        <option value="">Escoja hora</option>
        <option value="12:00">12:00 p.m</option>
        <option value="15:00">3:00 p.m</option>
      </select>

      <button onClick={handleNext}>Siguiente</button>
    </div>
  );
}

export default PasoFecha;
