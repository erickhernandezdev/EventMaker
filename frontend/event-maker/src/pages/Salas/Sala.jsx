import React from "react";
import ReservationFlow from '../../components/ReservaFlow/ReservaFlow';
import { useState } from 'react';

function SalaPage({ sala }) {
  const [iniciandoReserva, setIniciandoReserva] = useState(false);
  // Está es la variable de estado que se debe modificar cuando un cliente selecciona 
  // una sala en especifico
  const [idSala, setIdSala] = useState(87);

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
        <ReservationFlow salaInicial={idSala} />
      )}
    </div>
  );
}

export default SalaPage;