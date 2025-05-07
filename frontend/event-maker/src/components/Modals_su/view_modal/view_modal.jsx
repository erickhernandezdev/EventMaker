import Modal from 'react-bootstrap/Modal';
import { Button } from 'react-bootstrap';
import "./view_modal.css"

function ViewModal({ entity, show, handleClose }) {
    return (
        <Modal show={show} dialogClassName="modal-90w" onHide={handleClose} backdrop="static" keyboard={false}>
            <Modal.Header closeButton>
                <Modal.Title>Detalles del Centro</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <p><strong>Nombre:</strong> {entity.NOMBRE}</p>
                <p><strong>Descripción:</strong> {entity.DESCRIPCION}</p>
                <p><strong>ID Distrito:</strong> {entity.ID_DISTRITO}</p>
                <p><strong>ID Persona:</strong> {entity.ID_PERSONA}</p>
            </Modal.Body>
        </Modal>
    );
}

export default ViewModal;
