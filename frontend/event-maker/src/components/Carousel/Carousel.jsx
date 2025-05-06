import Carousel from 'react-bootstrap/Carousel';
import "./Carousel.css"

import sala1 from '../../assets/imgs/sala1.jpg';
import sala2 from '../../assets/imgs/sala2.jpg';

function CarouselSlider() {
  return (
    <div className="container" style={{padding: 50, paddingTop: 10}} >
        <Carousel>
            <Carousel.Item interval={1250}>
                <div className="image-wrapper">
                    <img className="card-image" src={sala1} alt="Imagen Sala #1" style={{borderRadius: 0}}/>
                </div>
            </Carousel.Item>
            <Carousel.Item interval={1250}>
                <div className="image-wrapper">
                    <img className="card-image" src={sala2} alt="Imagen Sala #2" style={{borderRadius: 0}}/>
                </div>
            </Carousel.Item>
        </Carousel>
  </div>
  );
}

export default CarouselSlider;