import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ Nuevo import
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "./Room_slider.css";

import sala1 from "/images/sala1.jpg";
import sala2 from "/images/sala2.jpg";
import sala3 from "/images/sala3.jpg";
import sala4 from "/images/sala4.jpg";
import sala5 from "/images/sala5.jpg";
import sala6 from "/images/sala6.jpg";

import { getAllSalas } from "../../api/salas";
import Loading from "../Loading/Loading"; // Asegúrate que la ruta sea correcta

const imagenes = [sala1, sala2, sala3, sala4, sala5, sala6];

export default function RoomsSlider() {
  const [salas, setSalas] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate(); // ✅ Hook para redirección

  useEffect(() => {
    async function fetchSalas() {
      try {
        const data = await getAllSalas();
        const dataOrdenada = data.sort((a, b) => a.ID_SALA - b.ID_SALA);

        const salasConImagen = dataOrdenada.map((sala, index) => ({
          id: sala.ID_SALA,
          nombre: sala.NOMBRE,
          imagen: imagenes[index % imagenes.length],
        }));

        setSalas(salasConImagen);
      } catch (error) {
        console.error("Error al cargar las salas:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchSalas();
  }, []);

  return (
    <div className="rooms-sliderRS">
      <div className="container">
        <h2 className="titleRS">Nuestras Salas</h2>

        {isLoading ? (
          <Loading />
        ) : (
          <Swiper
            modules={[Navigation]}
            navigation
            spaceBetween={30}
            breakpoints={{
              0: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {salas.map((sala) => (
              <SwiperSlide key={sala.id}>
                <div className="card-containerRS">
                  <img
                    src={sala.imagen}
                    alt={sala.nombre}
                    className="card-imageRS"
                  />
                  <h3 className="card-titleRS">{sala.nombre}</h3>
                  <button
                    className="card-buttonRS"
                    onClick={() => navigate(`/salas/${sala.id}`)} // ✅ Redirección dinámica
                  >
                    Ver más
                  </button>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </div>
  );
}
