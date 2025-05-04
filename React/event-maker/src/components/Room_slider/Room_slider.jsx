import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import './Room_slider.css';

import sala1 from '../../assets/imgs/sala1.jpg';
import sala2 from '../../assets/imgs/sala2.jpg';
import sala3 from '../../assets/imgs/sala3.jpg';
import sala4 from '../../assets/imgs/sala4.jpg';
import sala5 from '../../assets/imgs/sala5.jpg';
import sala6 from '../../assets/imgs/sala6.jpg';

const salas = [
  { img: sala1, nombre: 'Sala 1' },
  { img: sala2, nombre: 'Sala 2' },
  { img: sala3, nombre: 'Sala 3' },
  { img: sala4, nombre: 'Sala 4' },
  { img: sala5, nombre: 'Sala 5' },
  { img: sala6, nombre: 'Sala 6' },
];

export default function RoomsSlider() {
  return (
    <div className="rooms-slider">
      <div className="container">
        <h2 className="title">Nuestras Salas</h2>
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
          {salas.map((sala, i) => (
            <SwiperSlide key={i}>
              <div className="card-container">
                <img src={sala.img} alt={sala.nombre} className="card-image" />
                <h3 className="card-title">{sala.nombre}</h3>
                <button className="card-button">Ver más</button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
