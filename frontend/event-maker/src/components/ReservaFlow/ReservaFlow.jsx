import React, { useState } from 'react';
import PasoFecha from './Pasos/PasoFecha';
import PasoSalas from './Pasos/PasoSalas';
import PasoServicios from './Pasos/PasoServicios';
import PasoResumen from './Pasos/PasoResumen';
import PasoPago from './Pasos/PasoPago';

import "./ReservaFlow.css"

const pasos = ['Fecha', 'Salas', 'Servicios', 'Resumen', 'Pago'];

function ReservaFlow({ salaInicial }) {
  const [pasoActual, setPasoActual] = useState(0);

  const [datosReserva, setDatosReserva] = useState({
    fecha: '',
    horaInicio: '',
    horaFin: '',
    salasSeleccionadas: salaInicial ? [salaInicial] : [],
    serviciosSeleccionados: []
  });

  const avanzar = () => setPasoActual(p => Math.min(p + 1, pasos.length - 1));
  const retroceder = () => setPasoActual(p => Math.max(p - 1, 0));

  const actualizarDatos = (nuevosDatos) => {
    setDatosReserva(prev => ({ ...prev, ...nuevosDatos }));
  };

  const componentes = [
    <PasoFecha avanzar={avanzar} datos={datosReserva} actualizar={actualizarDatos} />,
    <PasoSalas avanzar={avanzar} retroceder={retroceder} datos={datosReserva} actualizar={actualizarDatos} />,
    <PasoServicios avanzar={avanzar} retroceder={retroceder} datos={datosReserva} actualizar={actualizarDatos} />,
    <PasoResumen avanzar={avanzar} retroceder={retroceder} datos={datosReserva} />,
    <PasoPago retroceder={retroceder} datos={datosReserva} />
  ];

  return (
    <div className="reserva-container">
      <h2>Haz tu reserva</h2>

      <div className="barra-pasos">
        {pasos.map((nombre, idx) => (
          <div key={idx} className={`paso ${idx <= pasoActual ? 'activo' : ''}`}>
            <p>{idx + 1}. {nombre}</p>
            <div className="barra" />
          </div>
        ))}
      </div>

      <div className="contenido-paso">
        {componentes[pasoActual]}
      </div>
    </div>
  );
}

export default ReservaFlow;
