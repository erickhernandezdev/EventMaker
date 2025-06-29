import React from 'react';

const serviciosMock = [
  { id: 1, nombre: 'Catering', imagen: 'https://via.placeholder.com/100' },
  { id: 2, nombre: 'Sonido', imagen: 'https://via.placeholder.com/100' }
];

function PasoServicios({ avanzar, retroceder, actualizar, datos }) {
  const agregar = (serv) => {
    if (!datos.serviciosSeleccionados.some(s => s.id === serv.id)) {
      actualizar({ serviciosSeleccionados: [...datos.serviciosSeleccionados, serv] });
    }
  };

  const eliminar = (id) => {
    actualizar({ serviciosSeleccionados: datos.serviciosSeleccionados.filter(s => s.id !== id) });
  };

  return (
    <div>
      <h4>Servicios seleccionados:</h4>
      {datos.serviciosSeleccionados.map(serv => (
        <div key={serv.id}>
          <img src={serv.imagen} alt={serv.nombre} width={80} />
          {serv.nombre}
          <button onClick={() => eliminar(serv.id)}>Eliminar</button>
        </div>
      ))}

      <h5>Agregar servicios:</h5>
      {serviciosMock.map(serv => (
        <button key={serv.id} onClick={() => agregar(serv)}>+ {serv.nombre}</button>
      ))}

      <div>
        <button onClick={retroceder}>Anterior</button>
        <button onClick={avanzar}>Siguiente</button>
      </div>
    </div>
  );
}

export default PasoServicios;
