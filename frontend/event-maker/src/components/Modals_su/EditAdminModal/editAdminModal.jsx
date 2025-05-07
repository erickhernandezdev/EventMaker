import React from "react";
import "./editAdminModal.css";

const editAdminModal = ({
  formData,
  onChange,
  onClose,
  onSave
}) => {
  return (
    <div className="edit-modal-overlay">
      <div className="edit-modal-card">
        <div className="edit-modal-header">
          <h2>Modificar Administrador</h2>
          <button className="edit-close-button" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="edit-modal-form">
          <div className="edit-form-group">
            <label htmlFor="nombre">Correo Electronico</label>
            <input
              type="text"
              id="correo_electronico"
              name="CORREO_ELECTRONICO"
              value={formData.CORREO_ELECTRONICO}
              onChange={onChange}
            />
          </div>
          <div className="edit-form-group">
            <label htmlFor="descripcion">Primer Nombre</label>
            <input
              type="text"
              id="descripcion"
              name="PRIMER_NOMBRE"
              value={formData.PRIMER_NOMBRE}
              onChange={onChange}
            />
          </div>
          <div className="edit-form-group">
            <label htmlFor="descripcion">Segundo Nombre</label>
            <input
              type="text"
              id="descripcion"
              name="SEGUNDO_NOMBRE"
              value={formData.SEGUNDO_NOMBRE}
              onChange={onChange}
            />
          </div>
          <div className="edit-form-group">
            <label htmlFor="descripcion">Primer Apellido</label>
            <input
              type="text"
              id="descripcion"
              name="PRIMER_APELLIDO"
              value={formData.PRIMER_APELLIDO}
              onChange={onChange}
            />
          </div>
          <div className="edit-form-group">
            <label htmlFor="descripcion">Segundo Apellido</label>
            <input
              type="text"
              id="descripcion"
              name="SEGUNDO_APELLIDO"
              value={formData.SEGUNDO_APELLIDO}
              onChange={onChange}
            />
          </div>
          <div className="edit-form-group">
            <label htmlFor="descripcion">Documento de identidad</label>
            <input
              type="text"
              id="descripcion"
              name="DOCUMENTO_IDENTIDAD"
              value={formData.DOCUMENTO_IDENTIDAD}
              onChange={onChange}
            />
          </div>
          <div className="edit-form-group">
            <label htmlFor="descripcion">Fecha de nacimiento</label>
            <input
              type="text"
              id="descripcion"
              name="FECHA_NACIMIENTO"
              value={formData.FECHA_NACIMIENTO}
              onChange={onChange}
            />
          </div>
          <div className="edit-form-group">
            <label htmlFor="descripcion">Telefono</label>
            <input
              type="text"
              id="descripcion"
              name="TELEFONO_CONTACTO"
              value={formData.TELEFONO_CONTACTO}
              onChange={onChange}
            />
          </div>
          <div className="edit-form-group">
            <label htmlFor="descripcion">Direcion de residencia</label>
            <input
              type="text"
              id="descripcion"
              name="DIRECCION_RESIDENCIA"
              value={formData.DIRECCION_RESIDENCIA}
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

export default editAdminModal;
