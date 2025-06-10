import Modal from 'react-bootstrap/Modal';
import { Button } from 'react-bootstrap';
import "./ViewTipoModal.css"

function ViewModal({ entity, onClose }) {
  return (
    <Modal show onHide={onClose} backdrop="static" keyboard={false} centered>
      <Modal.Header closeButton>
        <Modal.Title>Detalles del Tipo de Equipo</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p><strong>Nombre:</strong> {entity.NOMBRE}</p>
        <p><strong>Descripción:</strong> {entity.DESCRIPCION}</p>
      </Modal.Body>
    </Modal>
  );
}

export default ViewModal;
