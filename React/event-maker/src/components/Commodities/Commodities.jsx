import './Commodities.css';

// Importar imágenes
import sala1 from '../../assets/imgs/sala1.jpg';
import sala2 from '../../assets/imgs/sala2.jpg';
import sala3 from '../../assets/imgs/sala3.jpg';
import sala4 from '../../assets/imgs/sala4.jpg';
import sala5 from '../../assets/imgs/catering.jpg';
import sala6 from '../../assets/imgs/sala6.jpg';

export default function Commodities() {
  return (
    <div className="container my-5 map-container commodities">
      <h2>Nuestras Instalaciones</h2>

      {/* Mapa */}
      <div className="map-responsive mb-4">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d833.4550515808542!2d-84.09249824467676!3d9.91845188523665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8fa0e3484121828b%3A0x60721df9e648cd07!2sWW95%2B92Q%2C%20San%20Jos%C3%A9%2C%20Sagrada%20Familia!5e0!3m2!1ses-419!2scr!4v1744095192556!5m2!1ses-419!2scr"
          width="600"
          height="450"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Ubicación Event Maker"
        ></iframe>
      </div>

      {/* Collage */}
      <div className="row">
        {[sala1, sala2, sala3, sala4, sala5, sala6].map((img, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <img src={img} className="img-fluid shadow" alt={`Sala ${index + 1}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
