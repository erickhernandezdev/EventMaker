import Modal from 'react-bootstrap/Modal';
import { Button } from 'react-bootstrap';
import "./ViewServicioModal.css"

function ViewServicioModal({ entity, onClose }) {
    return (
        <Modal show onHide={onClose} backdrop="static" keyboard={false}>
            <Modal.Header closeButton>
                <Modal.Title>Detalles del Servicio</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <p><strong>Nombre:</strong> {entity.NOMBRE}</p>
                <p><strong>Descripción:</strong> {entity.DESCRIPCION}</p>
                <p><strong>Disponibilidad:</strong> {entity.DISPONIBLE}</p>
                <p><strong>Precio por Unidad:</strong> {entity.PRECIO_UNIDAD_SERVICIO}</p>
                <p><strong>ID Tipo Servicio:</strong> {entity.ID_TIPO_SERVICIO}</p>
                <p><strong>ID Persona:</strong> {entity.ID_PERSONA}</p>
            </Modal.Body>
        </Modal>
    );
}

export default ViewServicioModal;
