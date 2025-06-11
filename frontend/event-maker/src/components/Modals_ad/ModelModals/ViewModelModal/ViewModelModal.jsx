import Modal from 'react-bootstrap/Modal';
import { Button } from 'react-bootstrap';
//import "./ViewTipoModal.css"

function ViewModelModal({ entity, onClose }) {
    return (
        <Modal show onHide={onClose} backdrop="static" keyboard={false} centered>
            <Modal.Header closeButton>
                <Modal.Title>Detalles del Modelo</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <p><strong>Nombre:</strong> {entity.NOMBRE}</p>
                <p><strong>Tipo de equipo:</strong> {entity.NOMBRE_TIPO_EQUIPO}</p>
                <p><strong>Descripción:</strong> {entity.DESCRIPCION}</p>
                <p><strong>Marca:</strong> {entity.MARCA}</p>
                <p><strong>Modelo:</strong> {entity.MODELO}</p>

            </Modal.Body>
        </Modal>
    );
}

export default ViewModelModal;
