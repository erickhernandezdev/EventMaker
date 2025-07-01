import React, { useState } from "react";
import "./Salas.css";
import "../../assets/global.css";
import sala1 from "../../assets/images/sala1.jpg";
import sala2 from "../../assets/images/sala2.jpg";
import sala3 from "../../assets/images/sala3.jpg";
import sala4 from "../../assets/images/sala4.jpg";
import sala5 from "../../assets/images/sala5.jpg";
import sala6 from "../../assets/images/sala6.jpg";

import SalaCard from "./SalaCard";

function Salas() {
  const imagenes = [sala1, sala2, sala3, sala4, sala5, sala6];

  // Mock de 9+ salas
  const mockSalas = Array.from({ length: 12 }).map((_, idx) => ({
    id: idx + 1,
    nombre: `Sala ${idx + 1}`,
    descripcion: `Descripción de la sala ${idx + 1}. Ideal para reuniones y eventos.`,
    imagen: imagenes[idx % imagenes.length]  // Usa las imágenes cíclicamente
  }));

  // Paginación
  const [paginaActual, setPaginaActual] = useState(1);
  const salasPorPagina = 9;
  const totalPaginas = Math.ceil(mockSalas.length / salasPorPagina);

  const salasMostradas = mockSalas.slice(
    (paginaActual - 1) * salasPorPagina,
    paginaActual * salasPorPagina
  );

  const cambiarPagina = (dir) => {
    setPaginaActual((prev) =>
      dir === "siguiente"
        ? Math.min(prev + 1, totalPaginas)
        : Math.max(prev - 1, 1)
    );
  };

  return (
    <main className="salas-main">
      <h1 className="titulo-salas">Explora nuestras salas</h1>
      <div className="salas-grid">
        {salasMostradas.map((sala) => (
          <SalaCard key={sala.id} sala={sala} />
        ))}
      </div>

      <div className="paginacion">
        <button
          onClick={() => cambiarPagina("anterior")}
          disabled={paginaActual === 1}
        >
          ← Anterior
        </button>
        <span>
          Página {paginaActual} de {totalPaginas}
        </span>
        <button
          onClick={() => cambiarPagina("siguiente")}
          disabled={paginaActual === totalPaginas}
        >
          Siguiente →
        </button>
      </div>
    </main>
  );
}

export default Salas;
