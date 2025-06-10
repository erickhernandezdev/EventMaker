import React from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
import "./editAdminModal.css";
import Loading from "../../Loading/Loading";
import { formatDateFromStr, formatDateAPI } from '../../Utilities/Utilities.jsx'

const EditAdminModal = ({ formData, onClose, onSave, isLoading }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitted },
  } = useForm({
    defaultValues: {
      CORREO_ELECTRONICO: formData.CORREO_ELECTRONICO,
      PRIMER_NOMBRE: formData.PRIMER_NOMBRE,
      SEGUNDO_NOMBRE: formData.SEGUNDO_NOMBRE,
      PRIMER_APELLIDO: formData.PRIMER_APELLIDO,
      SEGUNDO_APELLIDO: formData.SEGUNDO_APELLIDO,
      DOCUMENTO_IDENTIDAD: formData.DOCUMENTO_IDENTIDAD,
      FECHA_NACIMIENTO: formatDateFromStr(formData.FECHA_NACIMIENTO),
      TELEFONO_CONTACTO: formData.TELEFONO_CONTACTO,
      DIRECCION_RESIDENCIA: formData.DIRECCION_RESIDENCIA,
    },
  });

  const onSubmit = (data) => {
    const updatedData = {
      ...formData, // mantiene los campos no incluidos en el form
      ...data, // campos editados desde el formulario
      FECHA_NACIMIENTO: formatDateAPI(data.FECHA_NACIMIENTO),
    };
    onSave(updatedData);
  };


  return (
    <Modal show onHide={onClose} backdrop="static" keyboard={false} centered>
      {!isLoading && (
        <Modal.Header closeButton className="ed-ce-modal-header">
          <Modal.Title>
            {formData["ID_ROL_USUARIO"] === "A"
              ? "Modificar Administrador"
              : "Modificar Cliente"}
          </Modal.Title>
        </Modal.Header>
      )}
      <Form
        onSubmit={handleSubmit(onSubmit)}
        className="ed-ce-full-form"
        noValidate
      >
        {isLoading ? (
          <Modal.Body className="ed-ce-modal-body">
            <div className="edit-loading-wrapper">
              <p className="edit-modal-message">Guardando cambios...</p>
              <Loading />
            </div>
          </Modal.Body>
        ) : (
          <Modal.Body className="ed-ce-modal-body">
            <Form.Group className="ed-ce-form-group" controlId="CORREO_ELECTRONICO">
              <Form.Label>Correo Electrónico</Form.Label>
              <Form.Control
                type="email"
                {...register("CORREO_ELECTRONICO", {
                  required: "Este campo es obligatorio",
                  pattern: {
                    value: /^\S+@\S+\.\S+$/,
                    message: "Correo electrónico inválido",
                  },
                })}
                isInvalid={isSubmitted && !!errors.CORREO_ELECTRONICO}
              />
              <Form.Control.Feedback type="invalid">
                {errors.CORREO_ELECTRONICO?.message}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="ed-ce-form-group" controlId="PRIMER_NOMBRE">
              <Form.Label>Primer Nombre</Form.Label>
              <Form.Control
                type="text"
                {...register("PRIMER_NOMBRE", {
                  required: "Este campo es obligatorio",
                })}
                isInvalid={isSubmitted && !!errors.PRIMER_NOMBRE}
              />
              <Form.Control.Feedback type="invalid">
                {errors.PRIMER_NOMBRE?.message}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="ed-ce-form-group" controlId="SEGUNDO_NOMBRE">
              <Form.Label>Segundo Nombre</Form.Label>
              <Form.Control type="text" {...register("SEGUNDO_NOMBRE")} />
            </Form.Group>

            <Form.Group className="ed-ce-form-group" controlId="PRIMER_APELLIDO">
              <Form.Label>Primer Apellido</Form.Label>
              <Form.Control
                type="text"
                {...register("PRIMER_APELLIDO", {
                  required: "Este campo es obligatorio",
                })}
                isInvalid={isSubmitted && !!errors.PRIMER_APELLIDO}
              />
              <Form.Control.Feedback type="invalid">
                {errors.PRIMER_APELLIDO?.message}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="ed-ce-form-group" controlId="SEGUNDO_APELLIDO">
              <Form.Label>Segundo Apellido</Form.Label>
              <Form.Control type="text" {...register("SEGUNDO_APELLIDO")} />
            </Form.Group>

            <Form.Group className="ed-ce-form-group" controlId="DOCUMENTO_IDENTIDAD">
              <Form.Label>Documento de Identidad</Form.Label>
              <Form.Control
                type="text"
                {...register("DOCUMENTO_IDENTIDAD", {
                  required: "Este campo es obligatorio",
                })}
                isInvalid={isSubmitted && !!errors.DOCUMENTO_IDENTIDAD}
              />
              <Form.Control.Feedback type="invalid">
                {errors.DOCUMENTO_IDENTIDAD?.message}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="ed-ce-form-group" controlId="FECHA_NACIMIENTO">
              <Form.Label>Fecha de Nacimiento</Form.Label>
              <Form.Control
                type="date"
                {...register("FECHA_NACIMIENTO", {
                  required: "Este campo es obligatorio",
                })}
                isInvalid={isSubmitted && !!errors.FECHA_NACIMIENTO}
              />
              <Form.Control.Feedback type="invalid">
                {errors.FECHA_NACIMIENTO?.message}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="ed-ce-form-group" controlId="TELEFONO_CONTACTO">
              <Form.Label>Teléfono</Form.Label>
              <Form.Control
                type="text"
                {...register("TELEFONO_CONTACTO", {
                  required: "Este campo es obligatorio",
                  pattern: {
                    value: /^\d+$/,
                    message: "El teléfono debe tener solo números",
                  },
                })}
                isInvalid={isSubmitted && !!errors.TELEFONO_CONTACTO}
              />
              <Form.Control.Feedback type="invalid">
                {errors.TELEFONO_CONTACTO?.message}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="ed-ce-form-group" controlId="DIRECCION_RESIDENCIA">
              <Form.Label>Dirección de Residencia</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                {...register("DIRECCION_RESIDENCIA", {
                  required: "Este campo es obligatorio",
                })}
                isInvalid={isSubmitted && !!errors.DIRECCION_RESIDENCIA}
              />
              <Form.Control.Feedback type="invalid">
                {errors.DIRECCION_RESIDENCIA?.message}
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
              Guardar
            </Button>
          </Modal.Footer>
        )}
      </Form>
    </Modal>
  );
};

export default EditAdminModal;
