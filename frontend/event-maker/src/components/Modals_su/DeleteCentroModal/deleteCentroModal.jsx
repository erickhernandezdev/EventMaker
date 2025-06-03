import React from "react";
import "./deleteCentroModal.css";
import { Modal, Button } from "react-bootstrap";

const DeleteCentroModal = ({ onClose, onConfirm }) => {
  return (
    <Modal show onHide={onClose} backdrop="static" keyboard={false} dialogClassName="delete-modal">
      <Modal.Body className="delete-modal-body">
        <p className="delete-modal-message">
          ¿Seguro que desea eliminar el centro?
        </p>
        <div className="delete-modal-buttons">
        <Button variant="secondary" onClick={onClose}>
          Cancelar
        </Button>
        <Button variant="danger" onClick={onConfirm}>
          Eliminar
        </Button>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default DeleteCentroModal;
