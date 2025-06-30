import React, { useState } from 'react';

// Datos simulados
const serviciosMock = [
  { id: 1, nombre: 'Catering', imagen: 'https://i.imgur.com/5l3XLj9.png' },
  { id: 2, nombre: 'Sonido Profesional', imagen: 'https://i.imgur.com/so8ENT7.png' }
];

function PasoServicios({ avanzar, retroceder, actualizar, datos }) {
  const [showAddOptions, setShowAddOptions] = useState(false);

  const agregar = (serv) => {
    if (!datos.serviciosSeleccionados.some(s => s.id === serv.id)) {
      actualizar({ serviciosSeleccionados: [...datos.serviciosSeleccionados, serv] });
    }
  };

  const eliminar = (id) => {
    actualizar({ serviciosSeleccionados: datos.serviciosSeleccionados.filter(s => s.id !== id) });
  };

  return (
    <>
      <h4>Servicios agregados:</h4>
      <div className="item-list">
        {datos.serviciosSeleccionados.length > 0 ? (
          datos.serviciosSeleccionados.map(serv => (
            <div key={serv.id} className="item-card">
              <img src={serv.imagen} alt={serv.nombre} />
              <p className="item-name">{serv.nombre}</p>
              <button onClick={() => eliminar(serv.id)} className="btn-eliminar">Eliminar</button>
            </div>
          ))
        ) : (
          <p>Aún no has agregado ningún servicio.</p>
        )}
      </div>

      <div className="add-more-section">
         Agrega otros servicios
         <button className="btn-add-circular" onClick={() => setShowAddOptions(!showAddOptions)}>+</button>
         {showAddOptions && (
            <div style={{display: 'flex', gap: '1rem', marginTop: '1rem'}}>
               {serviciosMock
                  .filter(servMock => !datos.serviciosSeleccionados.some(s => s.id === servMock.id))
                  .map(serv => (
                     <button key={serv.id} onClick={() => agregar(serv)}>
                        + {serv.nombre}
                     </button>
               ))}
            </div>
         )}
      </div>

      <div className="nav-buttons">
        <button onClick={retroceder}>Anterior</button>
        <button onClick={avanzar}>Siguiente</button>
      </div>
    </>
  );
}

export default PasoServicios;