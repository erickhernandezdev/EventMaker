import React, { useState } from "react";
import "./editAdminModal.css";
import Loading from "../../Loading/Loading";

const editAdminModal = ({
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
      "CORREO_ELECTRONICO",
      "PRIMER_NOMBRE",
      "PRIMER_APELLIDO",
      "DOCUMENTO_IDENTIDAD",
      "FECHA_NACIMIENTO",
      "TELEFONO_CONTACTO",
      "DIRECCION_RESIDENCIA"
    ];

    requiredFields.forEach(field => {
      if (!formData[field] || formData[field].trim() === "") {
        newErrors[field] = "Este campo es obligatorio";
      }
    });

    if (
      formData.CORREO_ELECTRONICO &&
      !/^\S+@\S+\.\S+$/.test(formData.CORREO_ELECTRONICO)
    ) {
      newErrors.CORREO_ELECTRONICO = "Correo electrónico inválido";
    }

    if (
      formData.TELEFONO_CONTACTO &&
      !/^\d+$/.test(formData.TELEFONO_CONTACTO)
    ) {
      newErrors.TELEFONO_CONTACTO = "El teléfono debe tener solo números";
    }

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
            <h2>
              {formData['ID_ROL_USUARIO'] === 'A'
                ? 'Modificar Administrador' :
                'Modificar Cliente'}
            </h2>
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
            {renderInput("Correo Electrónico", "CORREO_ELECTRONICO")}
            {renderInput("Primer Nombre", "PRIMER_NOMBRE")}
            {renderInput("Segundo Nombre", "SEGUNDO_NOMBRE")}
            {renderInput("Primer Apellido", "PRIMER_APELLIDO")}
            {renderInput("Segundo Apellido", "SEGUNDO_APELLIDO")}
            {renderInput("Documento de Identidad", "DOCUMENTO_IDENTIDAD")}
            {renderInput("Fecha de Nacimiento", "FECHA_NACIMIENTO")}
            {renderInput("Teléfono", "TELEFONO_CONTACTO")}
            {renderInput("Dirección de Residencia", "DIRECCION_RESIDENCIA")}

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

export default editAdminModal;
