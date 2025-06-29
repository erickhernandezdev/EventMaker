import React from 'react';

const salasMock = [
  { id: 1, nombre: 'Sala Real', imagen: 'https://via.placeholder.com/100' },
  { id: 2, nombre: 'Sala Aurora', imagen: 'https://via.placeholder.com/100' }
];

function PasoSalas({ avanzar, retroceder, actualizar, datos }) {
  const handleAgregarSala = (sala) => {
    if (!datos.salasSeleccionadas.some(s => s.id === sala.id)) {
      actualizar({ salasSeleccionadas: [...datos.salasSeleccionadas, sala] });
    }
  };

  const handleEliminarSala = (id) => {
    actualizar({ salasSeleccionadas: datos.salasSeleccionadas.filter(s => s.id !== id) });
  };

  return (
    <div>
      <h4>Salas agregadas:</h4>
      {datos.salasSeleccionadas.map(sala => (
        <div key={sala.id}>
          <img src={sala.imagen} alt={sala.nombre} width={80} />
          {sala.nombre}
          <button onClick={() => handleEliminarSala(sala.id)}>Eliminar</button>
        </div>
      ))}

      <h5>Agrega otras salas</h5>
      {salasMock.map(sala => (
        <button key={sala.id} onClick={() => handleAgregarSala(sala)}>+ {sala.nombre}</button>
      ))}

      <div>
        <button onClick={retroceder}>Anterior</button>
        <button onClick={avanzar}>Siguiente</button>
      </div>
    </div>
  );
}

export default PasoSalas;
