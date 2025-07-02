import React, { useState } from 'react';

import servicio1 from "../../../assets/servicios/Catering Card.jpg";
import servicio2 from "../../../assets/servicios/catering.jpg";
import servicio3 from "../../../assets/servicios/salones.png";
import servicio4 from "../../../assets/servicios/slide.jpg";

const servicioImagenes = [servicio1, servicio2, servicio3, servicio4];

function PasoServicios({ avanzar, retroceder, actualizar, datos, salaInfo }) {
  const [showServiceModal, setShowServiceModal] = useState(false);
  const MAX_SERVICIOS = 3;

  const serviciosDisponibles = salaInfo?.servicios
    ?.filter(serv =>
      !datos.serviciosSeleccionados.some(s => s.id === serv.ID_SERVICIO)
    )
    ?.map((serv, index) => ({
      id: serv.ID_SERVICIO,
      nombre: serv.NOMBRE,
      precioServicios: serv.PRECIO_UNIDAD_SERVICIO,
      imagen: servicioImagenes[serv.ID_SERVICIO % servicioImagenes.length]
    })) || [];

  const agregarServicio = (servicio) => {
    if (datos.serviciosSeleccionados.length >= MAX_SERVICIOS) {
      alert(`Puedes seleccionar un máximo de ${MAX_SERVICIOS} servicios.`);
      return;
    }

    if (!datos.serviciosSeleccionados.some(s => s.id === servicio.id)) {
      actualizar({ 
        serviciosSeleccionados: [...datos.serviciosSeleccionados, servicio],
        serviciosSeleccionadosId: [...datos.serviciosSeleccionadosId, servicio.id],
        precioServicios: datos.precioServicios + (servicio.precioServicios || 0)
      });
    }

    if (datos.serviciosSeleccionados.length + 1 >= MAX_SERVICIOS) {
      setShowServiceModal(false);
    }
  };

  const eliminarServicio = (id) => {
    const servicioEliminado = datos.serviciosSeleccionados.find(s => s.id === id);

    actualizar({
      serviciosSeleccionados: datos.serviciosSeleccionados.filter(s => s.id !== id),
      serviciosSeleccionadosId: datos.serviciosSeleccionadosId.filter(servId => servId !== id),
      precioServicios: datos.precioServicios - (servicioEliminado?.precioServicios || 0)
    });
  };

  const SelectionModal = ({ title, items, onSelect, onClose, renderItem }) => (
    <div className="modal-sv">
      <div className="modal-content-sv">
        <div className="modal-header-sv">
          <h5>{title}</h5>
          <button className="modal-close-btn-sv" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-scroll-sv">
          {items.length > 0 ? items.map(item => (
            <div
              key={item.id}
              className="modal-option-sv"
              onClick={() => onSelect(item)}
            >
              {renderItem(item)}
            </div>
          )) : <p>No hay más servicios para agregar.</p>}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <h4>Servicios agregados: ({datos.serviciosSeleccionados.length}/{MAX_SERVICIOS})</h4>
      <div className="item-list">
        {datos.serviciosSeleccionados.length > 0 ? (
          datos.serviciosSeleccionados.map(serv => (
            <div key={serv.id} className="item-card">
              <img src={serv.imagen} alt={serv.nombre} />
              <p className="item-name">{serv.nombre}</p>
              <button onClick={() => eliminarServicio(serv.id)} className="btn-eliminar">Eliminar</button>
            </div>
          ))
        ) : (
          <p>Aún no has agregado ningún servicio.</p>
        )}
      </div>

      {datos.serviciosSeleccionados.length < MAX_SERVICIOS && (
        <div className="add-more-section">
          Agrega otros servicios
          <button 
            className="btn-add-circular" 
            onClick={() => setShowServiceModal(true)}
          >
            +
          </button>
        </div>
      )}

      {showServiceModal && (
        <SelectionModal
          title="Selecciona un servicio"
          items={serviciosDisponibles}
          onSelect={agregarServicio}
          onClose={() => setShowServiceModal(false)}
          renderItem={(item) => `+ ${item.nombre}`}
        />
      )}

      <div className="nav-buttons">
        <button onClick={retroceder}>Anterior</button>
        <button onClick={avanzar}>Siguiente</button>
      </div>
    </>
  );
}

export default PasoServicios;
