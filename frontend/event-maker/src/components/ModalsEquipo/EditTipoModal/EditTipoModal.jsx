import React, { useState } from "react";
import { useForm } from 'react-hook-form';
import Modal from 'react-bootstrap/Modal';
import { Button, Form } from 'react-bootstrap';
import "./EditTipoModal.css";
import Loading from "../../Loading/Loading";

const editTipoEquipoModal = ({
  formData,
  onChange,
  onClose,
  onSave,
  isLoading,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitted },
  } = useForm({
    defaultValues: {
      nombre: formData.NOMBRE,
      descripcion: formData.DESCRIPCION,
    },
  });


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
