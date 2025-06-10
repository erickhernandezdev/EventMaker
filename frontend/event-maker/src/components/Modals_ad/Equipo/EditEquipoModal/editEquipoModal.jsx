import React, { useState } from "react";
import "./editEquipoModal.css"; // You'll need to create or adapt this CSS file
import Loading from "../../../Loading/Loading";

const EditEquipoModal = ({ // Changed component name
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
      "ID_MODELO_EQUIPO"
    ];

    requiredFields.forEach(field => {
      // Check for null, undefined, or empty string (after trimming for strings)
      if (
        formData[field] === null ||
        formData[field] === undefined ||
        (typeof formData[field] === 'string' && formData[field].trim() === "")
      ) {
        newErrors[field] = "Este campo es obligatorio";
      }
    });

    // Validate DISPONIBLE and PARA_SERVICIO as boolean-like numbers (0 or 1)
    if (formData.DISPONIBLE !== 0 && formData.DISPONIBLE !== 1) {
      newErrors.DISPONIBLE = "Debe ser 0 (No) o 1 (Sí)";
    }
    if (formData.PARA_SERVICIO !== 0 && formData.PARA_SERVICIO !== 1) {
      newErrors.PARA_SERVICIO = "Debe ser 0 (No) o 1 (Sí)";
    }

    // You might want to add more specific validation for IDs if they need to be numbers
    const idFields = ["ID_CENTRO_EVENTOS", "ID_SALA", "ID_PERSONA", "ID_MODELO_EQUIPO"];
    idFields.forEach(field => {
        // Only validate if a value is present, as ID_SALA can be null
        if (formData[field] !== null && formData[field] !== undefined && !/^\d+$/.test(formData[field])) {
            newErrors[field] = "Debe ser un número válido.";
        }
    });


    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Helper to render input fields
  const renderInput = (label, name, type = "text") => (
    <div className="edit-form-group">
      <label htmlFor={name}>{label}</label>
      <input
        type={type}
        id={name}
        name={name}
        value={formData[name] ?? ""} // Use nullish coalescing to handle null/undefined values
        onChange={onChange}
      />
      {errors[name] && <div className="edit-error">{errors[name]}</div>}
    </div>
  );

  // Helper to render checkbox fields for boolean-like numbers (0/1)
  const renderCheckbox = (label, name) => (
    <div className="edit-form-group checkbox-group">
      <input
        type="checkbox"
        id={name}
        name={name}
        checked={formData[name] === 1} // Checkbox is checked if value is 1
        onChange={(e) => onChange({ target: { name: name, value: e.target.checked ? 1 : 0 } })} // Convert boolean to 1 or 0
      />
      <label htmlFor={name}>{label}</label>
      {errors[name] && <div className="edit-error">{errors[name]}</div>}
    </div>
  );

  return (
    <div className="edit-modal-overlay">
      <div className="edit-modal-card">
        {!isLoading && (
        <div className="edit-modal-header">
          <h2>Modificar Equipo Físico</h2> {/* Changed title */}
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
            {renderCheckbox("Disponible", "DISPONIBLE")} {/* Using checkbox */}
            {renderCheckbox("Para Servicio", "PARA_SERVICIO")} {/* Using checkbox */}
            {renderInput("ID Centro de Eventos", "ID_CENTRO_EVENTOS", "number")}
            {renderInput("ID Sala (Opcional)", "ID_SALA", "number")} {/* ID_SSALA can be null */}
            {renderInput("ID Persona Responsable", "ID_PERSONA", "number")}
            {renderInput("ID Modelo de Equipo", "ID_MODELO_EQUIPO", "number")}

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

export default EditEquipoModal; // Changed export name