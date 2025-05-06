import { Link } from "react-router-dom";
import "./AdminCards.css";

const AdminCard = ({ name, path, image }) => {
  return (
    <div className="admin-card">
      <Link to={path} className="admin-link">
        <div
          className="admin-image"
          style={{ backgroundImage: `url(${image})` }}
        >
          <div className="admin-overlay">
            <div className="view-centers-btn">
              Ver {name}
              <span className="arrow-icon">&#10095;</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default AdminCard;
