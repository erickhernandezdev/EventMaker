import React, { useEffect, useState } from "react";
import PasoFecha from './Pasos/PasoFecha';
import PasoServicios from './Pasos/PasoServicios';
import PasoResumen from './Pasos/PasoResumen';
import PasoPago from './Pasos/PasoPago';
import PasoAdicionales from './Pasos/PasoAdicionales';

import { getSalaInf, getSalasLibres } from '../../api/reserva.js'
import Loading from "../../components/Loading/Loading.jsx"

import {useAuth} from "../../context/AuthContext.jsx"

import "./ReservaFlow.css";

const pasos = ['Fecha', 'Servicios', 'Adicionales', 'Resumen', 'Pago'];

function ReservaFlow({ salaInicial, salaInfo }) {
  // The initial state for `pasoActual` is 0, starting at the "Fecha" step.
  const [pasoActual, setPasoActual] = useState(0);
  // Para mostrar el "spinner" mientras se cargan los datos desde la bd
  const [isLoading, setIsLoading] = useState(false);
  // De prueba para las salas libreas 
  const [salasLibres, setSalasLibres] = useState();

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
    precioServicios: 0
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
      salasDisponibles={salasLibres || []}
      salaInfo={salaInfo}
    />,
    <PasoResumen
      avanzar={avanzar}
      retroceder={retroceder}
      datos={datosReserva}
      actualizar={actualizarDatos}
      salaInfo={salaInfo}
      salasLibres={salasLibres}
    />,
    <PasoPago
      retroceder={retroceder}
      datos={datosReserva}
    />
  ] : [];
 // Si salaInfo es null, se retorna un array vacío para evitar el error.

  const getPasoClass = (idx) => {
    if (idx < pasoActual) return 'step completed';
    if (idx === pasoActual) return 'step active';
    return 'step';
  };

  // todo: BORRAR, de prueba para cargar las salas disponibles en un intervalor
  useEffect(() => {
    const cargarSalas = async () => {
      try {
        const data = await getSalasLibres(salaInicial, "2025-07-15T15:00:00.000Z", "2025-07-15T17:00:00.000Z");
        console.log(data)
        setSalasLibres(data);
      } catch (err) {
        console.error(err);
      }
    };
    cargarSalas();
  }, [salaInicial]);


  return (
    <div className="reserva-container">
        <>
          <div className="reserva-header">
            <h2>Haz tu reserva</h2>
          </div>
          {/*Sección de demostración, mover a otro lado */}
          {salaInfo && salaInfo.sala && (
            <div>
              <div>
                <label htmlFor="servicio">Aquí están los servicio: </label>
                <select id="servicio">
                  <option value="">Seleccione un servicio</option>
                  {salaInfo.servicios.map((servicio) => (
                    <option key={servicio.ID_SERVICIO} value={servicio.ID_SERVICIO}>
                      {servicio.NOMBRE}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="tipoEvento">Aquí están los eventos:</label>
                <select id="tipoEvento">
                  <option value="">Seleccione un tipo de servicio</option>
                  {salaInfo.tiposEvento.map((tipo) => (
                    <option key={tipo.ID_TIPO_EVENTO} value={tipo.ID_TIPO_EVENTO}>
                      {tipo.NOMBRE}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
          {salasLibres && (
            <div>
              <label htmlFor="tipoEvento">Aquí están las salas libres diferentes a la actual para la el rango de fechas "2025-07-15T15:00:00.000Z" a "2025-07-15T17:00:00.000Z" |respetar formato ISO al llamar|</label>
              <select id="tipoEvento">
                <option value="">Seleccione una sala</option>
                {salasLibres.map((sala) => (
                  <option key={sala.ID_SALA} value={sala.ID_SALA}>
                    {sala.NOMBRE}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div>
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