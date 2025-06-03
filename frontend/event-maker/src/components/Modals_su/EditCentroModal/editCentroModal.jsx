import React from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
import "./editCentroModal.css";

const EditCentroModal = ({ formData, onClose, onSave }) => {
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
    <Modal show onHide={onClose} backdrop="static" keyboard={false}>
      <Modal.Header closeButton className="ed-ce-modal-header">
        <Modal.Title>Editar Centro</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit((data) => onSave(data))} className="ed-ce-full-form" noValidate>
        <Modal.Body className="ed-ce-modal-body">
          <Form.Group controlId="nombre" className="ed-ce-form-group">
            <Form.Label className="fs-6">Nombre</Form.Label>
            <Form.Control
              type="text"
              placeholder="Ingrese el nombre del centro"
              {...register("nombre", {
                required: "Se requiere un nombre.",
                pattern: {
                  value: /^[a-zA-Z0-9 ]{8,20}$/,
                  message: "Debe tener entre 8 y 20 caracteres alfanuméricos.",
                },
              })}
              isInvalid={isSubmitted && !!errors.nombre}
            />
            {isSubmitted && errors.nombre && (
              <Form.Text className="ed-ce-text-danger">
                {errors.nombre.message}
              </Form.Text>
            )}
          </Form.Group>

          <Form.Group controlId="descripcion" className="ed-ce-form-group">
            <Form.Label className="fs-6">Descripción</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Ingrese la descripcin del centro"
              {...register("descripcion", {
                required: "Se requiere una descripcion.",
                minLength: {
                  value: 10,
                  message: "Debe tener al menos 10 caracteres.",
                },
              })}
              isInvalid={isSubmitted && !!errors.descripcion}
            />
            {isSubmitted && errors.descripcion && (
              <Form.Text className="ed-ce-text-danger">
                {errors.descripcion.message}
              </Form.Text>
            )}
          </Form.Group>
        </Modal.Body>

        <Modal.Footer className="ed-ce-modal-buttons">
          <Button variant="ed-ce-secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button
            variant="ed-ce-primary"
            onClick={() => document.querySelector("form").requestSubmit()}
          >
            Editar
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default EditCentroModal;
