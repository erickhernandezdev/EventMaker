import './About_us.css';
import backgroundImg from '../../assets/imgs/background0.jpg';

export default function AboutUs() {
  return (
    <section className="container my-5 shadow-sm about-us">
      <div className="row align-items-center mb-4">
        <div className="col-md-6">
          <img src={backgroundImg} alt="Commodities" className="card-image" />
        </div>

        <div className="col-md-6 about-p">
          <h4 className="fw-bold text-end mb-3">Sobre nosotros</h4>
          <p className="text-muted text-end" style={{ minHeight: '120px' }}>
            Event Maker, es un centro de eventos líder en Costa Rica, fundado en el año 2025 por una serie de jóvenes, quienes
            encontraron solución al problema de encontrar un centro de eventos a un precio asequible, con claridad en los pasos para reservar una sala y transparencia en el costo total del evento.
            <br /><br />
            Nuestro enfoque es realizar eventos corporativos o familiares, teniendo la oportunidad de facilitar la vida de nuestros clientes, al contar con servicios extras, como gastronómicos.
            <br /><br />
          </p>
        </div>
      </div>
    </section>
  );
}
