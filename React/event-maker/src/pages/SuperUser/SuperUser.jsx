import AdminCard from "../../components/AdminCards/AdminCards";
import "./SuperUser.css";
import adminsImage from "../../assets/imgs/admins.jpg";
import centrosImage from "../../assets/imgs/centros.jpg";
import logoImage from "../../assets/imgs/em01.png";

export default function SuperUser() {
  const cards = [
    {
      id: 1,
      name: "centros",
      image: centrosImage,
      path: "/superuser/centros",
    },
    {
      id: 2,
      name: "administradores",
      image: adminsImage,
      path: "/superuser/administradores",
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
