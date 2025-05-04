import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './ImageSlider.css';

export default function ImageSlider({images}) {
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
          {images.map((img, i) => (
            <SwiperSlide key={i} className="d-flex justify-content-center">
                <img src={img.img} className="card-image" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
