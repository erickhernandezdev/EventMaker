import React from 'react';

function PasoResumen({ avanzar, retroceder, datos }) {
  return (
    <div>
      <h4>Resumen</h4>
      <p><strong>Fecha:</strong> {datos.fecha}</p>
      <p><strong>Hora inicial:</strong> {datos.horaInicio}</p>
      <p><strong>Hora final:</strong> {datos.horaFin}</p>

      <p><strong>Salas seleccionadas:</strong></p>
      {datos.salasSeleccionadas.map(s => (
        <div key={s.id}>{s.nombre}</div>
      ))}

      <p><strong>Servicios seleccionados:</strong></p>
      {datos.serviciosSeleccionados.map(s => (
        <div key={s.id}>{s.nombre}</div>
      ))}

      <button onClick={retroceder}>Anterior</button>
      <button onClick={avanzar}>Proceder con la compra</button>
    </div>
  );
}

export default PasoResumen;
