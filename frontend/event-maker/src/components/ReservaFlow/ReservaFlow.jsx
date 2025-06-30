import React, { useEffect, useState } from "react";
import PasoFecha from './Pasos/PasoFecha';
import PasoServicios from './Pasos/PasoServicios';
import PasoResumen from './Pasos/PasoResumen';
import PasoPago from './Pasos/PasoPago';
import { getSalaInf, getSalasLibres } from '../../api/reserva.js'
import Loading from "../../components/Loading/Loading.jsx"

import "./ReservaFlow.css";

const pasos = ['Fecha', 'Servicios', 'Resumen', 'Pago'];

function ReservaFlow({ salaInicial }) {
  // The initial state for `pasoActual` is 0, starting at the "Fecha" step.
  const [pasoActual, setPasoActual] = useState(0);
  // Estados para manejar la información de la sala, el estado de carga y errores
  const [salaInfo, setSalaInfo] = useState(null);
  // Para mostrar el "spinner" mientras se cargan los datos desde la bd
  const [isLoading, setIsLoading] = useState(false);
  // De prueba para las salas libreas 
  const [salasLibres, setSalasLibres] = useState();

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

  const componentes = salaInfo ? [
    <PasoFecha avanzar={avanzar} actualizar={actualizarDatos} datos={datosReserva} ocupacion={salaInfo.ocupacion} />,
    <PasoServicios avanzar={avanzar} retroceder={retroceder} datos={datosReserva} actualizar={actualizarDatos} />,
    <PasoResumen avanzar={avanzar} retroceder={retroceder} datos={datosReserva} actualizar={actualizarDatos} />,
    <PasoPago retroceder={retroceder} datos={datosReserva} />
  ] : []; // Si salaInfo es null, se retorna un array vacío para evitar el error.

  const getPasoClass = (idx) => {
    if (idx < pasoActual) return 'step completed';
    if (idx === pasoActual) return 'step active';
    return 'step';
  };

  useEffect(() => {
    // Función asíncrona para obtener la información de la sala
    const fetchSalaInformation = async () => {
      try {
        setIsLoading(true);
        // Llama a a la API para obtener la información de la sala
        const data = await getSalaInf(salaInicial);
        console.log(data)
        setSalaInfo(data); // Guarda la información de la sala en el estado
      } catch (err) {
        console.error("Error al obtener la información de la sala:", err);
      } finally {
        setIsLoading(false);
      }
    };
    // revisar que exista el ID
    if (salaInicial) {
      fetchSalaInformation();
    }
  }, [salaInicial]);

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
      {isLoading ? (
        <Loading />
      ) : (
        <>
          <div className="reserva-header">
            <h2>Haz tu reserva</h2>
          </div>
          {/*Sección de demostración, mover a otro lado */}
          {salaInfo && salaInfo.sala && (
            <div>
              <p><strong>Mover lo siguiente a otro lado (Información de la sala)</strong></p>
              <p>Nombre: {salaInfo.sala[0].NOMBRE}</p>
              <p>Descripción: {salaInfo.sala[0].DESCRIPCION}</p>
              <p>Capacidad: {salaInfo.sala[0].CAPACIDAD}</p>
              <p>Precio base por hora:  &#8353;{salaInfo.sala[0].PRECIO_BASE_HORA}</p>
              <p>Piso: {salaInfo.sala[0].PISO}</p>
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
      )}
    </div>
  );
}

export default ReservaFlow;