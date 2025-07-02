import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Modal from "react-bootstrap/Modal";
import { Button, Form } from "react-bootstrap";
import "./AddTipoEventoModal.css";
import Loading from "../../../Loading/Loading";
import { useAuth } from "../../../../context/AuthContext";

function AddTipoEventoModal({ onClose, onCreate, isLoading }) {
  const { auth } = useAuth();
  const idUser = auth?.idUser;
  const {
    // Registra cada campo del formulario
    register,
    // Maneja la validación del formulario
    handleSubmit,
    // Maneja el estado del formulario
    formState: { errors, isSubmitted },
  } = useForm();

  // Maneja el evento de envío del formulario
  const onSubmit = async (data) => {
    const nuevoTipoEvento = {
      NOMBRE: data.nombre,
      DESCRIPCION: data.descripcion,
      ID_PERSONA: idUser,
    };
    await onCreate(nuevoTipoEvento);
    onClose();
  };

  return (
    <Modal show onHide={onClose} backdrop="static" keyboard={false} centered>
      {!isLoading && (
        <Modal.Header closeButton className="ag-ce-modal-header">
          <Modal.Title>Añadir Tipo de Evento</Modal.Title>
        </Modal.Header>
      )}

      <Modal.Body className="ag-ce-modal-body">
        {isLoading ? (
          <div className="delete-loading-wrapper">
            <p className="add-modal-message">Agregando tipo de evento...</p>
            <Loading />
          </div>
        ) : (
          <Form
            className="ag-ce-full-form"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            <Form.Group controlId="nombre" className="ag-ce-form-group">
              <Form.Label className="fs-6">Nombre *</Form.Label>
              <Form.Control
                type="text"
                placeholder="Ingrese el nombre del tipo de evento"
                {...register("nombre", {
                  required: "Se requiere un nombre.",
                  pattern: {
                    value: /^[a-zA-Z0-9 ]{5,20}$/,
                    message:
                      "Debe tener entre 5 y 20 caracteres alfanuméricos.",
                  },
                })}
                isInvalid={isSubmitted && !!errors.nombre}
              />
              {isSubmitted && errors.nombre && (
                <Form.Text className="text-danger">
                  {errors.nombre.message}
                </Form.Text>
              )}
            </Form.Group>

            <Form.Group controlId="descripcion" className="ag-ce-form-group">
              <Form.Label className="fs-6">Descripción *</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Ingrese una descripción"
                {...register("descripcion", {
                  required: "Se requiere una descripción.",
                })}
                isInvalid={isSubmitted && !!errors.descripcion}
              />
              {isSubmitted && errors.descripcion && (
                <Form.Text className="text-danger">
                  {errors.descripcion.message}
                </Form.Text>
              )}
            </Form.Group>
          </Form>
        )}
      </Modal.Body>

      {!isLoading && (
        <Modal.Footer className="ag-ce-modal-buttons">
          <Button variant="ag-ce-secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button
            variant="ag-ce-primary"
            onClick={() => document.querySelector("form").requestSubmit()}
          >
            Crear
          </Button>
        </Modal.Footer>
      )}
    </Modal>
  );
}

export default AddTipoEventoModal;
