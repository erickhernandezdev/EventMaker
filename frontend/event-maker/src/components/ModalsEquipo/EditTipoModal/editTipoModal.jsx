import React, { useState } from "react";
import "./editTipoModal.css";
import Loading from "../../Loading/Loading";

const editTipoEquipoModal = ({
  formData,
  onChange,
  onClose,
  onSave,
  isLoading,
}) => {
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    const requiredFields = [
      "NOMBRE",
      "DESCRIPCION"
    ];

    requiredFields.forEach(field => {
      if (!formData[field] || formData[field].trim() === "") {
        newErrors[field] = "Este campo es obligatorio";
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const renderInput = (label, name, type = "text") => (
    <div className="edit-form-group">
      <label htmlFor={name}>{label}</label>
      <input
        type={type}
        id={name}
        name={name}
        value={formData[name]}
        onChange={onChange}
      />
      {errors[name] && <div className="edit-error">{errors[name]}</div>}
    </div>
  );

  return (
    <div className="edit-modal-overlay">
      <div className="edit-modal-card">
        {!isLoading && (
          <div className="edit-modal-header">
            <h2>Modificar Tipo de equipo</h2>
            <button className="edit-close-button" onClick={onClose}>
              ×
            </button>
          </div>
        )}

        {isLoading ? (
          <div className="edit-loading-wrapper">
            <p className="edit-modal-message">Guardando cambios...</p>
            <Loading />
          </div>
        ) : (
          <div className="edit-modal-form">
            {renderInput("Nombre del Tipo de Equipo ", "NOMBRE")}
            {renderInput("Descripcion", "DESCRIPCION")}

            <button
              onClick={() => {
                if (validateForm()) {
                  onSave();
                }
              }}
              className="edit-save-button"
            >
              Guardar
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default editTipoEquipoModal;
