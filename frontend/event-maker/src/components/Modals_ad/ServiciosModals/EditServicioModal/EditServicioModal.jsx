import React from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
import "./EditServicioModal.css";
import Loading from "../../../Loading/Loading";

const EditServicioModal = ({ formData, onClose, onSave, isLoading }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitted },
  } = useForm({
    defaultValues: {
      nombre: formData.NOMBRE,
      descripcion: formData.DESCRIPCION,
      disponible: formData.DISPONIBLE,
      precio: formData.PRECIO_UNIDAD_SERVICIO,
    },
  });

  return (
    <Modal show onHide={onClose} backdrop="static" keyboard={false} centered>
      {!isLoading && (
        <Modal.Header closeButton className="ed-ce-modal-header">
          <Modal.Title>Editar Servicio</Modal.Title>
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
              <p className="add-modal-message">Editando servicio...</p>
              <Loading />
            </div>
          </Modal.Body>
        ) : (
          <Modal.Body className="ed-ce-modal-body">
            <Form.Group controlId="nombre" className="ed-ce-form-group">
              <Form.Label className="fs-6">Nombre *</Form.Label>
              <Form.Control
                type="text"
                placeholder="Ingrese el nombre del servicio"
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
                placeholder="Ingrese la descripcion del servicio"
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

            <Form.Group controlId="disponible" className="ed-ce-form-group">
              <Form.Label className="fs-6">Disponibilidad *</Form.Label>
              <Form.Select
                {...register("disponible", {
                  required: "Se requiere un estado de disponibilidad.",
                  pattern: {
                    value: /^(0|1)$/,
                    message: "Debe ser 0 o 1.",
                  },
                })}
                isInvalid={isSubmitted && !!errors.disponible}
              >
                <option value="">Seleccione...</option>
                <option value="1">Disponible</option>
                <option value="0">No Disponible</option>
              </Form.Select>
              {isSubmitted && errors.disponible && (
                <Form.Text className="text-danger">
                  {errors.disponible.message}
                </Form.Text>
              )}
            </Form.Group>

            <Form.Group controlId="precio" className="ed-ce-form-group">
              <Form.Label className="fs-6">Precio *</Form.Label>
              <Form.Control
                type="text"
                placeholder="Ingrese el precio del servicio"
                {...register("precio", {
                  required: "Se requiere un precio.",
                  pattern: {
                    value: /^\d{3,}$/,
                    message:
                      "Debe tener entre 5 y 20 caracteres alfanuméricos.",
                  },
                })}
                isInvalid={isSubmitted && !!errors.precio}
              />
              {isSubmitted && errors.precio && (
                <Form.Text className="text-danger">
                  {errors.precio.message}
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

export default EditServicioModal;
