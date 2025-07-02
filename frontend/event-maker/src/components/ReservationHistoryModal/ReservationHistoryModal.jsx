import Modal from 'react-bootstrap/Modal';
import { Button } from 'react-bootstrap';
import "../Modals_su/view_modal/view_modal.css"

function ReservationHistoryModal({ entity, onClose }) {
    return (
        <Modal show onHide={onClose} backdrop="static" keyboard={false}>
            <Modal.Header closeButton>
                <Modal.Title>Detalles de la Reservación</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <p><strong>ID:</strong> {entity.id}</p>
                <p><strong>Fecha Inicio:</strong> {entity.fecha_inicio}</p>
                <p><strong>Fecha Final:</strong> {entity.fecha_fin}</p>
            </Modal.Body>
        </Modal>
    );
}

export default ReservationHistoryModal;
