import React from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
import "../../../Modals_ad/ServiciosModals/EditServicioModal/EditServicioModal.css";
import Loading from "../../../Loading/Loading";

const EditModelModal = ({ formData, onClose, onSave, isLoading, typesEquipMap }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitted },
  } = useForm({
    defaultValues: formData
  });


  return (
    <Modal show onHide={onClose} backdrop="static" keyboard={false} centered>
      {!isLoading && (
        <Modal.Header closeButton className="ed-ce-modal-header">
          <Modal.Title>Modificar modelo de equipo</Modal.Title>
        </Modal.Header>
      )}
      <Form
        onSubmit={handleSubmit((data) => {
          const payload = { ...data, ID_MODELO_EQUIPO: formData.ID_MODELO_EQUIPO };
          onSave(payload);
        })}
        className="ed-ce-full-form"
        noValidate
      >
        {isLoading ? (
          <Modal.Body className="ed-ce-modal-body">
            <div className="delete-loading-wrapper">
              <p className="add-modal-message">Editando modelo de equipo...</p>
              <Loading />
            </div>
          </Modal.Body>
        ) : (
          <Modal.Body className="ed-ce-modal-body">

            <Form.Group className="ed-ce-form-group">
              <Form.Label className="fs-6">Nombre</Form.Label>
              <Form.Control
                type="text"
                placeholder="Ej: ThinkPad T14"
                {...register("NOMBRE", {
                  required: "Se requiere un nombre.",
                  pattern: {
                    value: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\s_-]{5,50}$/,
                    message:
                      "Debe tener entre 5 y 50 caracteres alfanuméricos.",
                  },
                })}
                isInvalid={isSubmitted && !!errors.NOMBRE}
              />
              {isSubmitted && errors.NOMBRE && (
                <Form.Text className="text-danger">
                  {errors.NOMBRE.message}
                </Form.Text>
              )}
            </Form.Group>

            <Form.Group className="ed-ce-form-group">
              <Form.Label className="fs-6">Marca</Form.Label>
              <Form.Control
                type="text"
                placeholder="Ej: Lenovo"
                {...register("MARCA", {
                  required: "Se requiere la marca.",
                  pattern: {
                    value: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\s_-]{2,30}$/,
                    message:
                      "Debe tener entre 2 y 30 caracteres alfanuméricos.",
                  },
                })}
                isInvalid={isSubmitted && !!errors.MARCA}
              />
              {isSubmitted && errors.MARCA && (
                <Form.Text className="text-danger">
                  {errors.MARCA.message}
                </Form.Text>
              )}
            </Form.Group>

            <Form.Group className="ed-ce-form-group">
              <Form.Label className="fs-6">Modelo</Form.Label>
              <Form.Control
                type="text"
                placeholder="Ej: Lenovo"
                {...register("MODELO", {
                  required: "Se requiere el modelo del equipo.",
                  pattern: {
                    value: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\s_-]{2,30}$/,
                    message:
                      "Debe tener entre 2 y 30 caracteres alfanuméricos.",
                  },
                })}
                isInvalid={isSubmitted && !!errors.MODELO}
              />
              {isSubmitted && errors.MODELO && (
                <Form.Text className="text-danger">
                  {errors.MODELO.message}
                </Form.Text>
              )}
            </Form.Group>


            <Form.Group className="ed-ce-form-group">
              <Form.Label className="fs-6">Descripción</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Ingrese la descripcion del tipo de servicio"
                {...register("DESCRIPCION", {
                  required: "Se requiere una descripcion.",
                  pattern: {
                    value: /^(\b[\wÀ-ÿñÑ]+\b[\s]*){3,}$/,
                    message:
                      "Debe tener minimo 3 palabras.",
                  },
                })}
                isInvalid={isSubmitted && !!errors.DESCRIPCION}
              />
              {isSubmitted && errors.DESCRIPCION && (
                <Form.Text className="text-danger">
                  {errors.DESCRIPCION.message}
                </Form.Text>
              )}
            </Form.Group>
            <Form.Group className="ed-ce-form-group">
              <Form.Label className="fs-6">Tipo de equipo</Form.Label>
              <Form.Select
                {...register("ID_TIPO_EQUIPO", {
                  required: "Debe seleccionar un tipo de equipo.",
                })}
                isInvalid={isSubmitted && !!errors.ID_TIPO_EQUIPO}
              >
                <option value="">Seleccione una opción</option>
                {[...typesEquipMap.entries()].map(([id, nombre]) => (
                  <option key={id} value={id}>
                    {nombre}
                  </option>
                ))}
              </Form.Select>
              <Form.Control.Feedback type="invalid">
                {errors.ID_TIPO_EQUIPO?.message}
              </Form.Control.Feedback>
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

export default EditModelModal;
