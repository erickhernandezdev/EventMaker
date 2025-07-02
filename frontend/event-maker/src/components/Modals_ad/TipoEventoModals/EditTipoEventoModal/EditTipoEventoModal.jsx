import React from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
import "./EditTipoEventoModal.css";
import Loading from "../../../Loading/Loading";

const EditTipoEventoModal = ({ formData, onClose, onSave, isLoading }) => {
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
    <Modal show onHide={onClose} backdrop="static" keyboard={false} centered>
      {!isLoading && (
        <Modal.Header closeButton className="ed-ce-modal-header">
          <Modal.Title>Editar Tipo de Evento</Modal.Title>
        </Modal.Header>
      )}
      <Form
        onSubmit={handleSubmit((data) => onSave(data))}
        className="ed-ce-full-form"
        noValidate
      >
        {isLoading ? (
          <Modal.Body className="ed-ce-modal-body">
            <div className="delete-loading-wrapper">
              <p className="add-modal-message">Editando tipo de evento...</p>
              <Loading />
            </div>
          </Modal.Body>
        ) : (
          <Modal.Body className="ed-ce-modal-body">
            <Form.Group controlId="nombre" className="ed-ce-form-group">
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

            <Form.Group controlId="descripcion" className="ed-ce-form-group">
              <Form.Label className="fs-6">Descripción *</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Ingrese la descripcion del tipo de evento"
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
                <Form.Text className="text-danger">
                  {errors.descripcion.message}
                </Form.Text>
              )}
            </Form.Group>
          </Modal.Body>
        )}

        {!isLoading && (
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
        )}
      </Form>
    </Modal>
  );
};

export default EditTipoEventoModal;
