import React, { useState } from 'react';
import CalendarioInteractivo from './CalendarioInteractivo';

function PasoFecha({ avanzar, actualizar, datos }) {
  const [fecha, setFecha] = useState(datos.fecha || '');
  const [horaInicio, setHoraInicio] = useState(datos.horaInicio || '');
  const [horaFin, setHoraFin] = useState(datos.horaFin || '');

  const handleNext = () => {
    if (!fecha || !horaInicio || !horaFin) {
      alert("Por favor, complete todos los campos de fecha y hora.");
      return;
    }
    actualizar({ fecha, horaInicio, horaFin });
    avanzar();
  };

  // La función para manejar el cambio de fecha se pasa al calendario
  const handleFechaChange = (nuevaFecha) => {
    setFecha(nuevaFecha);
  };

  return (
    <>
      <div className="date-step-container">
        <CalendarioInteractivo 
          fechaSeleccionada={fecha} 
          onFechaChange={handleFechaChange} 
        />

        <div className="time-selection">
          <div>
            <label htmlFor="hora-inicio">Hora inicio</label>
            <select id="hora-inicio" value={horaInicio} onChange={e => setHoraInicio(e.target.value)}>
              <option value="">Escoja hora</option>
              <option value="10:00">10:00 a.m</option>
              <option value="11:00">11:00 a.m</option>
              <option value="12:00">12:00 p.m</option>
              <option value="13:00">1:00 p.m</option>
              <option value="14:00">2:00 p.m</option>
              <option value="15:00">3:00 p.m</option>
            </select>
          </div>
          <div>
            <label htmlFor="hora-fin">Hora fin</label>
            <select id="hora-fin" value={horaFin} onChange={e => setHoraFin(e.target.value)}>
              <option value="">Escoja hora</option>
              <option value="11:00">11:00 a.m</option>
              <option value="12:00">12:00 p.m</option>
              <option value="13:00">1:00 p.m</option>
              <option value="14:00">2:00 p.m</option>
              <option value="15:00">3:00 p.m</option>
              <option value="16:00">4:00 p.m</option>
            </select>
          </div>
        </div>
      </div>

      <div className="nav-buttons right-align">
        <button onClick={handleNext}>Siguiente</button>
      </div>
    </>
  );
}

export default PasoFecha;