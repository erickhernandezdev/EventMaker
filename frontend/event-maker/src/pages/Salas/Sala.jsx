import React from "react";
import ReservationFlow from '../../components/ReservaFlow/ReservaFlow';
import { useState } from 'react';

function SalaPage({ sala }) {
  const [iniciandoReserva, setIniciandoReserva] = useState(false);

  return (
    <div className="sala-page">
      {!iniciandoReserva ? (
        <>
          <h2>{sala.nombre}</h2>
          <img src={sala.imagen} alt={sala.nombre} width={300} />
          <p>{sala.descripcion}</p>
          <button onClick={() => setIniciandoReserva(true)}>
            Reservar esta sala
          </button>
        </>
      ) : (
        <ReservationFlow salaInicial={sala} />
      )}
    </div>
  );
}

export default SalaPage;