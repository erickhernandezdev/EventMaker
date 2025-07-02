import Modal from 'react-bootstrap/Modal';
import "./ViewTipoEventoModal.css"

function ViewTipoEventoModal({ entity, onClose }) {
    return (
        <Modal show onHide={onClose} backdrop="static" keyboard={false}>
            <Modal.Header closeButton>
                <Modal.Title>Detalles del Tipo de Evento</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <p><strong>Nombre:</strong> {entity.NOMBRE}</p>
                <p><strong>Descripción:</strong> {entity.DESCRIPCION}</p>
                <p><strong>Agregado por:</strong> {entity.CORREO_ELECTRONICO_PERSONA}</p>
            </Modal.Body>
        </Modal>
    );
}

export default ViewTipoEventoModal;
