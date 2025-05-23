import Modal from 'react-bootstrap/Modal';
import "../../../Modals_su/view_modal/view_modal.css"

function ViewModal({ entity, onClose }) {
    return (
        <Modal show onHide={onClose} backdrop="static" keyboard={false}>
            <Modal.Header closeButton>
                <Modal.Title>Detalles de "{entity.name}"</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <p><strong>Nombre:</strong> {entity.NOMBRE}</p>
                <p><strong>Descripción:</strong> {entity.DESCRIPCION}</p>
            </Modal.Body>
        </Modal>
    );
}

export default ViewModal;
