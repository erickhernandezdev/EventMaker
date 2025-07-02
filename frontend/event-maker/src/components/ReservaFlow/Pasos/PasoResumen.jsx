import React from 'react';

import sala1 from "../../../assets/images/sala1.jpg";
import sala2 from "../../../assets/images/sala2.jpg";
import sala3 from "../../../assets/images/sala3.jpg";
import sala4 from "../../../assets/images/sala4.jpg";
import sala5 from "../../../assets/images/sala5.jpg";
import sala6 from "../../../assets/images/sala6.jpg";

import tipo1 from "../../../assets/tipoevento/sala6.jpg";
import tipo2 from "../../../assets/tipoevento/sala5.jpg";
import tipo3 from "../../../assets/tipoevento/fiesta.jpg";

import servicio1 from "../../../assets/servicios/Catering Card.jpg";
import servicio2 from "../../../assets/servicios/catering.jpg";
import servicio3 from "../../../assets/servicios/salones.png";
import servicio4 from "../../../assets/servicios/slide.jpg";

import useCarrito from '../../../pages/Carrito/useCarrito';

import { useNavigate } from 'react-router-dom';

// Las imágenes ahora están en un array para asignación cíclica
const servicioImagenes = [servicio1, servicio2, servicio3, servicio4];
const imagenes = [sala1, sala2, sala3, sala4, sala5, sala6];
const tipoImagenes = [tipo1, tipo2, tipo3];

function PasoResumen({ avanzar, retroceder, datos, actualizar, salaInfo, salasLibres }) {
  const { addItem } = useCarrito();
  const navigate = useNavigate();
  var baseId = Date.now();
  
  const handleEliminarServicio = (id) => {
    actualizar({
      serviciosSeleccionados: datos.serviciosSeleccionados.filter(s => s.id !== id)
    });
  };

  const handleAgregarReserva = () => {
    const nuevaReserva = {
      // Para carrito
      id: baseId++,
      date: datos.fecha,
      startTime: datos.horaInicio,
      endTime: datos.horaFin,
      services: datos.serviciosSeleccionados.map(serv => serv.nombre),
      price: datos.precioSalas + datos.precioServicios,
      // Para reserva
      idPersona: datos.idPersona,
      roomsId: datos.salasSeleccionadas.map(sala => sala ),
      idTipoEvento: datos.idTipoEvento,
      serviciesId: datos.serviciosSeleccionadosId,
      rooms: datos.salasSeleccionadasNombres
    };
    console.log(datos.serviciosSeleccionados);
    console.log(datos.salasSeleccionadas);
    console.log(datos.idTipoEvento);
    console.log(datos.serviciosSeleccionadosId);
    console.log(datos.salasSeleccionadasNombres);
    console.log(datos.salasSeleccionadas);

    addItem(nuevaReserva);
    navigate('/carrito');
  };

  const tipoEventoSeleccionado = salaInfo?.tiposEvento.find(
    (tipo) => tipo.ID_TIPO_EVENTO === datos.tipoEvento
  );

  const salaPrincipal = salaInfo?.sala?.[0];
  const salaAdicional = salasLibres?.find(
    (sala) => sala.ID_SALA === datos.salaAdicional
  );

  const getImagenSala = (idSala) => imagenes[idSala % imagenes.length];
  const getImagenTipoEvento = (idTipo) => tipoImagenes[idTipo % tipoImagenes.length];
  const getImagenServicio = (id) => servicioImagenes[id % servicioImagenes.length];

  return (
    <>
      <h4>Resumen de tu reserva</h4>
      <div className="summary-details">
        <p><strong>Fecha:</strong> {new Date(datos.fecha + 'T00:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
        <p><strong>Hora inicial:</strong> {datos.horaInicio} a.m</p>
        <p><strong>Hora final:</strong> {datos.horaFin} p.m</p>
      </div>

      {salaPrincipal && (
        <>
          <h4 style={{ marginTop: '2rem' }}>Sala seleccionada:</h4>
          <div className="item-list">
            <div className="item-card">
              <img src={getImagenSala(salaPrincipal.ID_SALA)} alt={salaPrincipal.NOMBRE} />
              <p className="item-name">{salaPrincipal.NOMBRE}</p>
            </div>
          </div>
        </>
      )}

      {salaAdicional && (
        <>
          <h4 style={{ marginTop: '2rem' }}>Sala adicional:</h4>
          <div className="item-list">
            <div className="item-card">
              <img src={getImagenSala(salaAdicional.ID_SALA)} alt={salaAdicional.NOMBRE} />
              <p className="item-name">{salaAdicional.NOMBRE}</p>
            </div>
          </div>
        </>
      )}

      {tipoEventoSeleccionado && (
        <>
          <h4 style={{ marginTop: '2rem' }}>Tipo de evento:</h4>
          <div className="item-list">
            <div className="item-card">
              <img src={getImagenTipoEvento(tipoEventoSeleccionado.ID_TIPO_EVENTO)} alt={tipoEventoSeleccionado.NOMBRE} />
              <p className="item-name">{tipoEventoSeleccionado.NOMBRE}</p>
            </div>
          </div>
        </>
      )}

        <h4 style={{ marginTop: '2rem' }}>Servicios seleccionados:</h4>
        <div className="item-list">
        {datos.serviciosSeleccionados.length > 0 ? (
            datos.serviciosSeleccionados.map(s => (
            <div key={s.id} className="item-card">
                <img
                src={getImagenServicio(s.id)}
                alt={s.nombre}
                />
                <p className="item-name">{s.nombre}</p>
            </div>
            ))
        ) : (
            <p>No seleccionaste servicios adicionales.</p>
        )}
        </div>

        <h4 style={{ marginTop: '2rem' }}>Precio total: <strong>₡{datos.precioSalas + datos.precioServicios}</strong></h4>
        <p>Salas: ₡{datos.precioSalas}</p>
        <p>Servicios adicionales: ₡{datos.precioServicios}</p>

      <div className="nav-buttons">
        <button onClick={retroceder}>Anterior</button>
        <button onClick={handleAgregarReserva}>Agregar al carrito</button>
      </div>
    </>
  );
}

export default PasoResumen;
