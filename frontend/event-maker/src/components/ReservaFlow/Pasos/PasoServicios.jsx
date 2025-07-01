import React, { useState } from 'react';

import servicio1 from "../../../assets/servicios/Catering Card.jpg";
import servicio2 from "../../../assets/servicios/catering.jpg";
import servicio3 from "../../../assets/servicios/salones.png";
import servicio4 from "../../../assets/servicios/slide.jpg";

// Las imágenes ahora están en un array para asignación cíclica
const servicioImagenes = [servicio1, servicio2, servicio3, servicio4];

const serviciosMock = [
  { id: 1, nombre: 'Catering' },
  { id: 2, nombre: 'Sonido Profesional' },
  { id: 3, nombre: 'Decoración Floral' },
  { id: 4, nombre: 'DJ y Música en Vivo' }
];

function PasoServicios({ avanzar, retroceder, actualizar, datos }) {
  const [showServiceModal, setShowServiceModal] = useState(false);
  const MAX_SERVICIOS = 3;

  const agregarServicio = (servicio) => {
    if (datos.serviciosSeleccionados.length >= MAX_SERVICIOS) {
      alert(`Puedes seleccionar un máximo de ${MAX_SERVICIOS} servicios.`);
      return;
    }
    
    if (!datos.serviciosSeleccionados.some(s => s.id === servicio.id)) {
      const servicioConImagen = {
        ...servicio,
        // Se asigna la imagen usando el operador de módulo (%) para ciclar el array
        imagen: servicioImagenes[servicio.id % servicioImagenes.length]
      };
      actualizar({ 
        serviciosSeleccionados: [...datos.serviciosSeleccionados, servicioConImagen] 
      });
    }
    
    if (datos.serviciosSeleccionados.length + 1 >= MAX_SERVICIOS) {
      setShowServiceModal(false);
    }
  };

  const eliminarServicio = (id) => {
    actualizar({
      serviciosSeleccionados: datos.serviciosSeleccionados.filter(s => s.id !== id)
    });
  };

  const serviciosDisponibles = serviciosMock.filter(
    servMock => !datos.serviciosSeleccionados.some(s => s.id === servMock.id)
  );

  // --- COMPONENTE MODAL REUTILIZABLE ---
  const SelectionModal = ({ title, items, onSelect, onClose, renderItem }) => (
    <div className="modal">
      <div className="modal-content">
        <div className="modal-header">
          <h5>{title}</h5>
          <button className="modal-close-btn" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-scroll">
          {items.length > 0 ? items.map(item => (
            <div
              key={item.id}
              className="modal-option"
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