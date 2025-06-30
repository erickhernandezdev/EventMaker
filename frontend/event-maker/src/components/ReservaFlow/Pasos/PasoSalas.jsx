import React, { useState } from 'react';

// Datos simulados. En una app real, vendrían de una API.
const salasMock = [
  { id: 1, nombre: 'Sala Real', imagen: 'https://i.imgur.com/MVjd3va.png' },
  { id: 2, nombre: 'Sala Aurora', imagen: 'https://i.imgur.com/5i3Cih1.png' }
];

function PasoSalas({ avanzar, retroceder, actualizar, datos }) {
  const [showAddOptions, setShowAddOptions] = useState(false);

  const handleAgregarSala = (sala) => {
    if (!datos.salasSeleccionadas.some(s => s.id === sala.id)) {
      actualizar({ salasSeleccionadas: [...datos.salasSeleccionadas, sala] });
    }
  };

  const handleEliminarSala = (id) => {
    actualizar({ salasSeleccionadas: datos.salasSeleccionadas.filter(s => s.id !== id) });
  };

  return (
    <>
      <h4>Salas agregadas:</h4>
      <div className="item-list">
        {datos.salasSeleccionadas.length > 0 ? (
          datos.salasSeleccionadas.map(sala => (
            <div key={sala.id} className="item-card">
              <img src={sala.imagen} alt={sala.nombre} />
              <p className="item-name">{sala.nombre}</p>
              <button onClick={() => handleEliminarSala(sala.id)} className="btn-eliminar">Eliminar</button>
            </div>
          ))
        ) : (
          <p>Aún no has agregado ninguna sala.</p>
        )}
      </div>

      <div className="add-more-section">
         Agrega otras salas
         <button className="btn-add-circular" onClick={() => setShowAddOptions(!showAddOptions)}>+</button>
         {showAddOptions && (
            <div style={{display: 'flex', gap: '1rem', marginTop: '1rem'}}>
               {salasMock
                  .filter(salaMock => !datos.salasSeleccionadas.some(s => s.id === salaMock.id))
                  .map(sala => (
                     <button key={sala.id} onClick={() => handleAgregarSala(sala)}>
                        + {sala.nombre}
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

export default PasoSalas;