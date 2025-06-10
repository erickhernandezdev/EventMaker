import React from "react";
import ".//deleteAdminModal.css";
import { Modal, Button } from "react-bootstrap";
import Loading from "../../Loading/Loading";

const DeleteCentroModal = ({ onClose, onConfirm, isLoading, entity }) => {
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
              {entity === "clientes" ? "Eliminando el cliente..." : "Eliminando el administrador..."}
            </p>
            <Loading />
          </div>
        ) : (
          <>
            <p className="delete-modal-message">
              {entity === "clientes" ? "¿Seguro que desea eliminar el cliente?" : "¿Seguro que desea eliminar el administrador?"}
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
