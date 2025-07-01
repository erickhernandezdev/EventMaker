import React, { useState, useEffect } from 'react';
import CalendarioInteractivo from './CalendarioInteractivo';
import {
  calcularDisponibilidadPorDia,
  obtenerHorasDisponiblesPorDia
} from "./AuxiliarPasoFecha.js";

function PasoFecha({ avanzar, actualizar, datos, ocupacion }) {
  const [fecha, setFecha] = useState(datos.fecha || '');
  const [horaInicio, setHoraInicio] = useState(datos.horaInicio || '');
  const [horaFin, setHoraFin] = useState(datos.horaFin || '');
  const [diasNoDisponibles, setDiasNoDisponibles] = useState([]);
  const [horasDisponiblesDia, setHorasDisponiblesDia] = useState({});
  const [opcionesHoraInicio, setOpcionesHoraInicio] = useState([]);
  const [opcionesHoraFin, setOpcionesHoraFin] = useState([]);

  useEffect(() => {
    const disponibilidad = calcularDisponibilidadPorDia(ocupacion);
    console.log("Disponibilidad por día:", disponibilidad);

    const dias = disponibilidad
      .filter(d => d.horas_disponibles <= 3)
      .map(d => d.fecha);
    setDiasNoDisponibles(dias);

    const horasDisp = obtenerHorasDisponiblesPorDia(ocupacion);
    console.log("Horas disponibles por día:", horasDisp);

    setHorasDisponiblesDia(horasDisp);
  }, [ocupacion]);

  useEffect(() => {
    setHoraInicio('');
    setHoraFin('');
    setOpcionesHoraFin([]);

    if (!fecha || !horasDisponiblesDia[fecha]) {
      setOpcionesHoraInicio([]);
      return;
    }

    const disponibles = horasDisponiblesDia[fecha];
    const opcionesValidas = [];

    for (let i = 0; i < disponibles.length - 1; i++) {
      const horaActual = parseInt(disponibles[i].split(':')[0], 10);
      const horaSiguiente = parseInt(disponibles[i + 1].split(':')[0], 10);
      if (horaSiguiente - horaActual === 1) {
        opcionesValidas.push(disponibles[i]);
      }
    }

    console.log("Opciones válidas de hora inicio:", opcionesValidas);
    setOpcionesHoraInicio(opcionesValidas);
  }, [fecha, horasDisponiblesDia]);

  useEffect(() => {
    if (!fecha || !horaInicio) {
      setOpcionesHoraFin([]);
      return;
    }

    const disponibles = horasDisponiblesDia[fecha] || [];
    const startIndex = disponibles.indexOf(horaInicio);
    const nuevasOpciones = [];

    for (let i = startIndex + 1; i < disponibles.length; i++) {
      const prev = parseInt(disponibles[i - 1].split(':')[0], 10);
      const curr = parseInt(disponibles[i].split(':')[0], 10);
      if (curr - prev === 1) {
        nuevasOpciones.push(disponibles[i]);
      } else {
        break;
      }
    }

    console.log("Opciones de hora fin válidas:", nuevasOpciones);
    setOpcionesHoraFin(nuevasOpciones);

    if (nuevasOpciones.length === 1) {
      setHoraFin(nuevasOpciones[0]);
    } else {
      setHoraFin('');
    }
  }, [horaInicio, fecha, horasDisponiblesDia]);

  const handleFechaChange = (nuevaFecha) => {
    console.log("Fecha seleccionada:", nuevaFecha);
    setFecha(nuevaFecha);
  };

  const handleNext = () => {
    if (!fecha || !horaInicio || !horaFin) {
      alert("Por favor, completa fecha, hora inicio y hora fin.");
      return;
    }

    actualizar({ fecha, horaInicio, horaFin });
    avanzar();
  };

  return (
    <>
      <div className="date-step-container">
        <CalendarioInteractivo
          fechaSeleccionada={fecha}
          onFechaChange={handleFechaChange}
          diasNoDisponibles={diasNoDisponibles}
        />

        <div className="time-selection">
          <div>
            <label htmlFor="hora-inicio">Hora inicio</label>
            <select
              id="hora-inicio"
              value={horaInicio}
              onChange={e => {
                console.log("Hora inicio seleccionada:", e.target.value);
                setHoraInicio(e.target.value);
              }}
              disabled={!fecha}
            >
              <option value="">Escoja hora</option>
              {opcionesHoraInicio.map(h => (
                <option key={h} value={h}>{h}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="hora-fin">Hora fin</label>
            <select
              id="hora-fin"
              value={horaFin}
              onChange={e => {
                console.log("Hora fin seleccionada:", e.target.value);
                setHoraFin(e.target.value);
              }}
              disabled={!horaInicio || opcionesHoraFin.length === 0}
            >
              <option value="">Escoja hora</option>
              {opcionesHoraFin.map(h => (
                <option key={h} value={h}>{h}</option>
              ))}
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
