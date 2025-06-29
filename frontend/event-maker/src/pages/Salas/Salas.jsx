import React from "react";
import "./Salas.css";
import "../../assets/global.css";

import Sala from "./Sala";

function Salas() {
  // Mock para testeo
  const mockSala = {
    id: 1,
    nombre: "Sala Real",
    descripcion: "Una sala elegante y espaciosa para eventos importantes.",
    imagen: "https://via.placeholder.com/300x200"
  };

  return (
    <main className="salas-main">
      <h1>Estas son las Salas</h1>
      <Sala sala={mockSala} />
    </main>
  );
}

export default Salas;
