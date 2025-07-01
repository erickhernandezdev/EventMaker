import React from "react";
import "./SalaCard.css";
import { useNavigate } from "react-router-dom";

function SalaCard({ sala }) {
  const navigate = useNavigate();

  const handleReservarClick = () => {
    navigate(`/salas/${sala.id}`);
  };

  return (
    <div className="sala-card">
      <img src={sala.imagen} alt={sala.nombre} className="sala-imagen" />
      <div className="sala-info">
        <h3>{sala.nombre}</h3>
        <p>{sala.descripcion}</p>
        <p>₡{sala.precio}/h</p>
        <button onClick={handleReservarClick} className="btn-reservar">Reservar</button>
      </div>
    </div>
  );
}

export default SalaCard;
