import React, { useState, useEffect } from "react";
import "./Salas.css";
import "../../assets/global.css";
import sala1 from "../../assets/images/sala1.jpg";
import sala2 from "../../assets/images/sala2.jpg";
import sala3 from "../../assets/images/sala3.jpg";
import sala4 from "../../assets/images/sala4.jpg";
import sala5 from "../../assets/images/sala5.jpg";
import sala6 from "../../assets/images/sala6.jpg";

import SalaCard from "./SalaCard";
import { getAllSalas } from "../../api/salas";
import Loading from "../../components/Loading/Loading"; // Asegúrate que la ruta sea correcta

function Salas() {
  const imagenes = [sala1, sala2, sala3, sala4, sala5, sala6];

  const [salas, setSalas] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [paginaActual, setPaginaActual] = useState(1);
  const salasPorPagina = 9;

  useEffect(() => {
    async function fetchSalas() {
      try {
        const data = await getAllSalas();

        const dataOrdenada = data.sort((a, b) => a.ID_SALA - b.ID_SALA);

        const salasConImagen = dataOrdenada.map((sala, index) => ({
          id: sala.ID_SALA,
          nombre: sala.NOMBRE,
          descripcion: sala.DESCRIPCION,
          precio: sala.PRECIO_BASE_HORA,
          imagen: imagenes[index % imagenes.length],
        }));

        setSalas(salasConImagen);
      } catch (error) {
        console.error("Error al obtener salas:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchSalas();
  }, []);

  const totalPaginas = Math.ceil(salas.length / salasPorPagina);

  const salasMostradas = salas.slice(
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

      {isLoading ? (
        <div className="loading-wrapper">
          <p className="cargando-texto">Cargando salas...</p>
          <Loading />
        </div>
      ) : (
        <>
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
        </>
      )}
    </main>
  );
}

export default Salas;
