import React, { useState } from 'react';
import PasoFecha from './Pasos/PasoFecha';
// PasoSalas is no longer imported as it's skipped
import PasoServicios from './Pasos/PasoServicios';
import PasoResumen from './Pasos/PasoResumen';
import PasoPago from './Pasos/PasoPago';

import "./ReservaFlow.css";

// "Salas" has been removed from the steps array
const pasos = ['Fecha', 'Servicios', 'Resumen', 'Pago'];

function ReservaFlow({ salaInicial }) {
  // The initial state for `pasoActual` remains 0, starting at the "Fecha" step.
  const [pasoActual, setPasoActual] = useState(0);

  const [datosReserva, setDatosReserva] = useState({
    fecha: '2025-04-15',
    horaInicio: '10:00',
    horaFin: '13:00',
    // The `salaInicial` is set directly. The user will not be able to change it.
    salasSeleccionadas: salaInicial ? [salaInicial] : [],
    serviciosSeleccionados: []
  });

  const avanzar = () => setPasoActual(p => Math.min(p + 1, pasos.length - 1));
  const retroceder = () => setPasoActual(p => Math.max(p - 1, 0));

  const actualizarDatos = (nuevosDatos) => {
    setDatosReserva(prev => ({ ...prev, ...nuevosDatos }));
  };

  // The `PasoSalas` component has been removed from the components array.
  const componentes = [
    <PasoFecha avanzar={avanzar} datos={datosReserva} actualizar={actualizarDatos} />,
    <PasoServicios avanzar={avanzar} retroceder={retroceder} datos={datosReserva} actualizar={actualizarDatos} />,
    <PasoResumen avanzar={avanzar} retroceder={retroceder} datos={datosReserva} actualizar={actualizarDatos} />,
    <PasoPago retroceder={retroceder} datos={datosReserva} />
  ];

  const getPasoClass = (idx) => {
    if (idx < pasoActual) return 'step completed';
    if (idx === pasoActual) return 'step active';
    return 'step';
  };

  return (
    <div className="reserva-container">
      <div className="reserva-header">
        <h2>Haz tu reserva</h2>
      </div>

      <div className="steps-progress">
        {pasos.map((nombre, idx) => (
          <div key={idx} className={getPasoClass(idx)}>
            {idx + 1}. {nombre}
          </div>
        ))}
      </div>

      <div className="paso-actual">
        {componentes[pasoActual]}
      </div>
    </div>
  );
}

export default ReservaFlow;