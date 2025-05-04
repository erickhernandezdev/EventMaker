import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './ImageSlider.css';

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

export default function ImageSlider() {
  return (
    <div className="rooms-slider py-5">
      <div className="container" style={{padding: "1rem", paddingTop: "0rem"}}>
        <Swiper
          modules={[Navigation, Pagination]}
          navigation
          pagination={{ clickable: true }}
          slidesPerView={1}
          className="card-list"
        >
          {salas.map((sala, i) => (
            <SwiperSlide key={i} className="d-flex justify-content-center">
                <img src={sala.img} alt={sala.nombre} className="card-image" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
