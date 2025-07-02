import React, { useEffect, useState } from "react";
import PasoFecha from './Pasos/PasoFecha';
import PasoServicios from './Pasos/PasoServicios';
import PasoResumen from './Pasos/PasoResumen';
import PasoAdicionales from './Pasos/PasoAdicionales';

import { getSalaInf, getSalasLibres } from '../../api/reserva.js'
import Loading from "../../components/Loading/Loading.jsx"

import {useAuth} from "../../context/AuthContext.jsx"

import "./ReservaFlow.css";

const pasos = ['Fecha', 'Servicios', 'Adicionales', 'Resumen'];

function ReservaFlow({ salaInicial, salaInfo }) {
  // The initial state for `pasoActual` is 0, starting at the "Fecha" step.
  const [pasoActual, setPasoActual] = useState(0);
  // Para mostrar el "spinner" mientras se cargan los datos desde la bd
  const [isLoading, setIsLoading] = useState(false);
  // De prueba para las salas libreas 
  const [salasLibres, setSalasLibres] = useState();
  const [salasLibresInternas, setSalasLibresInternas] = useState([]);

  const {auth} = useAuth();
  const idUser = auth?.idUser;

  const [datosReserva, setDatosReserva] = useState({
    idPersona: idUser,
    fecha: '2025-04-15',
    horaInicio: '10:00',
    horaFin: '13:00',
    salasSeleccionadas: salaInicial ? [salaInicial] : [],
    serviciosSeleccionados: [],
    tipoEvento: '',
    salaAdicional: '',
    precioSalas: 0,
    precioServicios: 0,
    idTipoEvento: 0,
    serviciosSeleccionadosId: [],
    salasSeleccionadasNombres: salaInfo?.sala?.[0]?.NOMBRE ? [salaInfo.sala[0].NOMBRE] : []
  });

  const avanzar = () => setPasoActual(p => Math.min(p + 1, pasos.length - 1));
  const retroceder = () => setPasoActual(p => Math.max(p - 1, 0));

  const actualizarDatos = (nuevosDatos) => {
    if (typeof nuevosDatos === "function") {
      setDatosReserva(prev => ({ ...prev, ...nuevosDatos(prev) }));
    } else {
      setDatosReserva(prev => ({ ...prev, ...nuevosDatos }));
    }
  };


  const componentes = salaInfo ? [
    <PasoFecha
      avanzar={avanzar}
      actualizar={actualizarDatos}
      datos={datosReserva}
      ocupacion={salaInfo.ocupacion}
    />,
    <PasoServicios
      avanzar={avanzar}
      retroceder={retroceder}
      datos={datosReserva}
      actualizar={actualizarDatos}
      salaInfo={salaInfo}
    />,
    <PasoAdicionales
      avanzar={avanzar}
      retroceder={retroceder}
      datos={datosReserva}
      actualizar={actualizarDatos}
      tiposEvento={salaInfo.tiposEvento}
      salaInfo={salaInfo}
      setSalasLibresGlobal={setSalasLibresInternas}
    />,
    <PasoResumen
      avanzar={avanzar}
      retroceder={retroceder}
      datos={datosReserva}
      actualizar={actualizarDatos}
      salaInfo={salaInfo}
      salasLibres={salasLibresInternas}
    />
  ] : [];

 // Si salaInfo es null, se retorna un array vacío para evitar el error.

  const getPasoClass = (idx) => {
    if (idx < pasoActual) return 'step completed';
    if (idx === pasoActual) return 'step active';
    return 'step';
  };

  return (
    <div className="reserva-container">
        <>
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
        </>
    </div>
  );
}

export default ReservaFlow;