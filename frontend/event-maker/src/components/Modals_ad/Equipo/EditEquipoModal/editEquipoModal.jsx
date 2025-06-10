import React, { useState } from "react";
import "./editEquipoModal.css";
import Loading from "../../../Loading/Loading";

const EditEquipoModal = ({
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
      "SERIE_DISPOSITIVO",
      "ID_CENTRO_EVENTOS",
      "ID_MODELO_EQUIPO",
    ];

    requiredFields.forEach((field) => {
      if (
        formData[field] === null ||
        formData[field] === undefined ||
        formData[field].toString().trim() === ""
      ) {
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
        value={formData[name] ?? ""}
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
            <h2>Modificar Equipo</h2>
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
            {renderInput("Serie del Dispositivo", "SERIE_DISPOSITIVO")}
            {renderInput("Disponible", "DISPONIBLE", "number")}
            {renderInput("Para Servicio", "PARA_SERVICIO", "number")}
            {renderInput("ID Centro de Eventos", "ID_CENTRO_EVENTOS", "number")}
            {renderInput("ID Sala", "ID_SALA", "number")}
            {renderInput("ID Persona Responsable", "ID_PERSONA", "number")}
            {renderInput("ID Modelo del Equipo", "ID_MODELO_EQUIPO", "number")}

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

export default EditEquipoModal;
