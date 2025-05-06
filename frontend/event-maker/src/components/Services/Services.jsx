import './Services.css';
import sala5 from '../../assets/imgs/sala5.jpg';

export default function Services() {
  return (
    <section className="container my-5 our-services">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold">Nuestros servicios</h4>
        <a href="#" className="btn btn-outline-secondary btn-sm">Ver todo</a>
      </div>

      {/* Servicio 1 */}
      <div className="row mx-0 mb-5 align-items-center shadow-sm service-01">
        <div className="col-md-6 p-0">
          <img src={sala5} alt="Servicio de Catering" className="card-image" />
        </div>
        <div className="col-md-6 p-2 content">
          <h5 className="fw-bold tittle ms-2">Servicio de Catering</h5>
          <p className="text-muted ms-2" style={{ minHeight: '120px' }}>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Explicabo mollitia ut distinctio ea vitae? Ad praesentium, perferendis ipsam quaerat quis doloribus esse nostrum id minus, alias neque incidunt? Vero eos culpa, harum quae eius beatae similique possimus vitae quia facere illo quisquam ad aliquam! Animi, rem unde! Reiciendis quas numquam tenetur unde pariatur ipsam earum doloribus nisi inventore?
          </p>
          <a href="#" className="btn btn-outline-secondary btn-sm ms-2">Ver más</a>
        </div>
      </div>
    </section>
  );
}
