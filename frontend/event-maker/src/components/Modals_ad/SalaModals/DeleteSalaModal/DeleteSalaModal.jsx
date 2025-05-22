import React from "react";
import "./DeleteSalaModal.css";

const DeleteSalaModal = ({ onClose, onConfirm }) => {
    return (
        <div className="delete-modal-overlay">
            <div className="delete-modal-card">
                <h2 className="delete-modal-title">
                    ¿Seguro que desea eliminar la sala?
                </h2>
                <div className="delete-modal-buttons">
                    <button className="delete-modal-button" onClick={onClose}>
                        No
                    </button>
                    <button className="delete-modal-button" onClick={onConfirm}>
                        Sí
                    </button>
                </div>
            </div>
        </div>
    );
};


export default DeleteSalaModal;
