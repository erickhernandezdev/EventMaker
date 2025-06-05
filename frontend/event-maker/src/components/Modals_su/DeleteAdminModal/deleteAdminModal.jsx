import React from "react";
import ".//deleteAdminModal.css";
import { Modal, Button, Toast, ToastContainer } from "react-bootstrap";
import Loading from "../../Loading/Loading";

const DeleteCentroModal = ({ onClose, onConfirm, isLoading }) => {
  return (
    <Modal
      show
      onHide={onClose}
      backdrop="static"
      keyboard={false}
      dialogClassName="delete-modal"
    >
      <Modal.Body className="delete-modal-body">
        {isLoading ? (
          <div className="delete-loading-wrapper">
            <p className="delete-modal-message">
              Eliminando el Administrador...
            </p>
            <Loading />
          </div>
        ) : (
          <>
            <p className="delete-modal-message">
              ¿Seguro que desea eliminar el admin?
            </p>
            <div className="delete-modal-buttons">
              <Button variant="secondary" onClick={onClose}>
                Cancelar
              </Button>
              <Button variant="danger" onClick={onConfirm}>
                Eliminar
              </Button>
            </div>
          </>
        )}
      </Modal.Body>
    </Modal>
  );
};

export default DeleteCentroModal;
