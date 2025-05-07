import React from "react";
import "./editCentroModal.css";

const EditCentroModal = ({
  formData,
  onChange,
  onClose,
  onSave
}) => {
  return (
    <div className="edit-modal-overlay">
      <div className="edit-modal-card">
        <div className="edit-modal-header">
          <h2>Modificar centro</h2>
          <button className="edit-close-button" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="edit-modal-form">
          <div className="edit-form-group">
            <label htmlFor="nombre">Nombre</label>
            <input
              type="text"
              id="nombre"
              name="NOMBRE"
              value={formData.NOMBRE}
              onChange={onChange}
            />
          </div>
          <div className="edit-form-group">
            <label htmlFor="descripcion">Descripción</label>
            <input
              type="text"
              id="descripcion"
              name="DESCRIPCION"
              value={formData.DESCRIPCION}
              onChange={onChange}
            />
          </div>
          <button onClick={onSave} className="edit-save-button">
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditCentroModal;
