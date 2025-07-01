import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ReservationFlow from '../../components/ReservaFlow/ReservaFlow';
import { getSalaInf } from "../../api/reserva";
import Loading from "../../components/Loading/Loading";

import "./Sala.css";

import sala1 from "../../assets/images/sala1.jpg";
import sala2 from "../../assets/images/sala2.jpg";
import sala3 from "../../assets/images/sala3.jpg";
import sala4 from "../../assets/images/sala4.jpg";
import sala5 from "../../assets/images/sala5.jpg";
import sala6 from "../../assets/images/sala6.jpg";

const imagenes = [sala1, sala2, sala3, sala4, sala5, sala6];

function SalaPage() {
  const { idSala } = useParams();
  const [sala, setSala] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  // Estados para manejar la información de la sala, el estado de carga y errores
  const [salaInfo, setSalaInfo] = useState(null);

  useEffect(() => {
    async function fetchSala() {
      try {
        const data = await getSalaInf(idSala);
        const info = data?.sala?.[0] ?? {};
        setSalaInfo(data);
        console.log(data);

        const salaConImagen = {
          id: info.ID_SALA,
          nombre: info.NOMBRE,
          descripcion: info.DESCRIPCION,
          imagen: imagenes[info.ID_SALA % imagenes.length],
        };

        setSala(salaConImagen);
      } catch (error) {
        console.error("Error al cargar datos de la sala:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchSala();
  }, [idSala]);

  if (isLoading) {
    return (
      <div className="loading-wrapper">
        <p className="cargando-texto">Cargando información de la sala...</p>
        <Loading />
      </div>
    );
  }

  if (!sala) {
    return <p>No se encontró información de la sala.</p>;
  }

  return (
    <div className="sala-page-container">
      <div className="sala-info-card">
        <img className="sala-imagen" src={sala.imagen} alt={sala.nombre} />
        <div className="sala-info">
          <h2 className="sala-nombre">{sala.nombre}</h2>
          <p className="sala-descripcion">{sala.descripcion}</p>
          <p>Capacidad: {salaInfo.sala[0].CAPACIDAD}</p>
          <p>Precio base por hora:  &#8353;{salaInfo.sala[0].PRECIO_BASE_HORA}</p>
          <p>Piso: {salaInfo.sala[0].PISO}</p>
        </div>
      </div>

      <div className="sala-reserva">
        <ReservationFlow salaInicial={sala.id} salaInfo={salaInfo}/>
      </div>
    </div>
  );
}

export default SalaPage;
