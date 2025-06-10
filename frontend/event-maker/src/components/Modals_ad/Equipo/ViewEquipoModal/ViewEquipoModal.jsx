import Modal from "react-bootstrap/Modal";
import { Button } from "react-bootstrap";
import "./ViewEquipoModal.css";

function ViewEquipoModal({ entity, onClose }) {
  return (
    <Modal show onHide={onClose} backdrop="static" keyboard={false}>
      <Modal.Header closeButton>
        <Modal.Title>Detalles del Equipo</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="equipo-details">
          {/* Información básica */}
          <div className="detail-section">
            <h5>Información del Dispositivo</h5>
            <p><strong>Serie del Dispositivo:</strong> {entity.SERIE_DISPOSITIVO}</p>
            <p><strong>Para Servicio:</strong> {entity.PARA_SERVICIO ? "Sí" : "No"}</p>
          </div>

          {/* Relaciones con otras entidades */}
          <div className="detail-section">
            <h5>Ubicación y Asignaciones</h5>
            <p><strong>Centro de Eventos:</strong> {entity.ID_CENTRO_EVENTOS ?? "No asignado"}</p>
            <p><strong>Sala:</strong> {entity.ID_SALA ?? "No asignada"}</p>
            <p><strong>Persona Responsable:</strong> {entity.ID_PERSONA ?? "No asignada"}</p>
            <p><strong>Modelo de Equipo:</strong> {entity.ID_MODELO_EQUIPO ?? "No asignado"}</p>
          </div>
        </div>
      </Modal.Body>
    </Modal>
  );
}

export default ViewEquipoModal;
