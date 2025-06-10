import Modal from 'react-bootstrap/Modal';
import "../../../Modals_su/view_modal/view_modal.css"

function ViewSalaModal({ entity, onClose }) {
    return (
        <Modal show onHide={onClose} backdrop="static" keyboard={false} centered>
            <Modal.Header closeButton>
                <Modal.Title>Detalles de la Sala</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <p><strong>Nombre:</strong> {entity.NOMBRE}</p>
                <p><strong>Descripción:</strong> {entity.DESCRIPCION}</p>
                <p><strong>Capacidad:</strong> {entity.CAPACIDAD}</p>
                <p><strong>Número Sala:</strong> {entity.NUMERO_SALA}</p>
                <p><strong>Piso:</strong> {entity.PISO}</p>
                <p><strong>Disponibilidad:</strong> {entity.DISPONIBLE}</p>
                <p><strong>Precio Base por Hora:</strong> {entity.PRECIO_BASE_HORA}</p>
            </Modal.Body>
        </Modal>
    );
}

export default ViewSalaModal;
