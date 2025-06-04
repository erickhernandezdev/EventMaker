import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import "./editAdminModal.css";

const EditAdminModal = ({ formData, onClose, onSave }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitted },
    reset,
  } = useForm({
    defaultValues: {
      ...formData,
    },
  });

  useEffect(() => {
    reset(formData); // actualiza los datos si cambian
  }, [formData, reset]);

  const onSubmit = (data) => {
    onSave(data);
  };

  return (
    <div className="edit-modal-overlay">
      <div className="edit-modal-card">
        <div className="edit-modal-header">
          <h2>Modificar Administrador</h2>
          <button className="edit-close-button" onClick={onClose}>
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="edit-modal-form" noValidate>
          <div className="edit-form-group">
            <label>Correo Electrónico</label>
            <input
              type="email"
              {...register("CORREO_ELECTRONICO", {
                required: "Este campo es obligatorio.",
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: "Correo inválido.",
                },
              })}
              className={errors.CORREO_ELECTRONICO ? "input-error" : ""}
            />
            {errors.CORREO_ELECTRONICO && (
              <span className="error-message">{errors.CORREO_ELECTRONICO.message}</span>
            )}
          </div>

          <div className="edit-form-group">
            <label>Primer Nombre</label>
            <input
              type="text"
              {...register("PRIMER_NOMBRE", {
                required: "Este campo es obligatorio.",
                minLength: { value: 2, message: "Mínimo 2 caracteres." },
              })}
              className={errors.PRIMER_NOMBRE ? "input-error" : ""}
            />
            {errors.PRIMER_NOMBRE && (
              <span className="error-message">{errors.PRIMER_NOMBRE.message}</span>
            )}
          </div>

          {/* Repetir lo mismo para los demás campos */}
          <div className="edit-form-group">
            <label>Segundo Nombre</label>
            <input
              type="text"
              {...register("SEGUNDO_NOMBRE")}
            />
          </div>

          <div className="edit-form-group">
            <label>Primer Apellido</label>
            <input
              type="text"
              {...register("PRIMER_APELLIDO", {
                required: "Este campo es obligatorio.",
              })}
            />
            {errors.PRIMER_APELLIDO && (
              <span className="error-message">{errors.PRIMER_APELLIDO.message}</span>
            )}
          </div>

          <div className="edit-form-group">
            <label>Segundo Apellido</label>
            <input
              type="text"
              {...register("SEGUNDO_APELLIDO")}
            />
          </div>

          <div className="edit-form-group">
            <label>Documento de identidad</label>
            <input
              type="text"
              {...register("DOCUMENTO_IDENTIDAD", {
                required: "Este campo es obligatorio.",
              })}
            />
            {errors.DOCUMENTO_IDENTIDAD && (
              <span className="error-message">{errors.DOCUMENTO_IDENTIDAD.message}</span>
            )}
          </div>

          <div className="edit-form-group">
            <label>Fecha de nacimiento</label>
            <input
              type="date"
              {...register("FECHA_NACIMIENTO", {
                required: "Este campo es obligatorio.",
              })}
            />
            {errors.FECHA_NACIMIENTO && (
              <span className="error-message">{errors.FECHA_NACIMIENTO.message}</span>
            )}
          </div>

          <div className="edit-form-group">
            <label>Teléfono</label>
            <input
              type="tel"
              {...register("TELEFONO_CONTACTO", {
                required: "Este campo es obligatorio.",
              })}
            />
            {errors.TELEFONO_CONTACTO && (
              <span className="error-message">{errors.TELEFONO_CONTACTO.message}</span>
            )}
          </div>

          <div className="edit-form-group">
            <label>Dirección de residencia</label>
            <input
              type="text"
              {...register("DIRECCION_RESIDENCIA", {
                required: "Este campo es obligatorio.",
              })}
            />
            {errors.DIRECCION_RESIDENCIA && (
              <span className="error-message">{errors.DIRECCION_RESIDENCIA.message}</span>
            )}
          </div>

          <button type="submit" className="edit-save-button">
            Guardar
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditAdminModal;
