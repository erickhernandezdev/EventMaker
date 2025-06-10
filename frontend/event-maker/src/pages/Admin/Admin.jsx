import AdminCard from "../../components/AdminCards/AdminCards.jsx";
import "./Admin.css";
import adminsImage from "../../assets/imgs/admins.jpg";
import centrosImage from "../../assets/imgs/centros.jpg";
import logoImage from "../../assets/imgs/em01.png";
import TSImage from "../../assets/imgs/Catering Card.jpg";
import tipoImage from "../../assets/imgs/proyector.jpg";

export default function Admin() {
  const cards = [
    {
      id: 1,
      name: "Salas",
      image: centrosImage,
      path: "/admin/salas",
    },
    {
      id: 2,
      name: "clientes",
      image: adminsImage,
      path: "/admin/clientes",
    },
    {
      id: 3,
      name: "Tipos Servicio",
      image: TSImage,
      path: "/admin/tiposServicios",
    },
    {
      id: 4,
      name: "Servicios Adicionales",
      image: TSImage,
      path: "/admin/servicios",
    },
    {
      id: 5,
      name: "Tipos de equipo",
      image: tipoImage,
      path: "/admin/tipoEquipo",
    },
  ];

  return (
    <div className="su-container">
      {/* Logo de Event Maker */}
      <div className="em-logo">
        <img src={logoImage} alt="Event Maker logo" className="em-logo-img" />
      </div>

      {/* Tarjetas de opción */}
      <div className="cards-container">
        {cards.map((card) => (
          <AdminCard
            key={card.id}
            name={card.name}
            image={card.image}
            path={card.path}
          />
        ))}
      </div>
    </div>
  );
}
