import React from "react";
import "./SalaCard.css";

function SalaCard({ sala }) {
  return (
    <div className="sala-card">
      <img src={sala.imagen} alt={sala.nombre} className="sala-imagen" />
      <div className="sala-info">
        <h3>{sala.nombre}</h3>
        <p>{sala.descripcion}</p>
        <button className="btn-reservar">Reservar</button>
      </div>
    </div>
  );
}

export default SalaCard;
