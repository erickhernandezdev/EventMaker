import React, { useState, useEffect } from "react";
import "./editCentroModal.css";

const EditCentroModal = ({ entity, onClose, onSave }) => {
  const [localEntity, setLocalEntity] = useState({ ...entity });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLocalEntity((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = () => {
    onSave(localEntity);
  };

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
              value={localEntity.NOMBRE || ""}
              onChange={handleChange}
            />
          </div>
          <div className="edit-form-group">
            <label htmlFor="descripcion">Descripción</label>
            <input
              type="text"
              id="descripcion"
              name="DESCRIPCION"
              value={localEntity.DESCRIPCION || ""}
              onChange={handleChange}
            />
          </div>
          <button onClick={handleSave} className="edit-save-button">
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditCentroModal;
