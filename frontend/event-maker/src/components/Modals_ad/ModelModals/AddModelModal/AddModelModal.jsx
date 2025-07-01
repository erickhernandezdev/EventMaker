import React from "react";
import { useForm } from "react-hook-form";
import Modal from "react-bootstrap/Modal";
import { Button, Form } from "react-bootstrap";
import Loading from "../../../Loading/Loading";
import { useAuth } from "../../../../context/AuthContext";
import "../../../ModalsEquipo/AddTipoModal/AddTipoModal.css"


function AddModelModal({ onClose, onCreate, isLoading, typesEquipMap }) {
  const { auth } = useAuth(); // contexto
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitted },
  } = useForm();

  const onSubmit = async (data) => {
    const nuevoModelo = {
      NOMBRE: data.nombre,
      MARCA: data.marca,
      MODELO: data.modelo,
      DESCRIPCION: data.descripcion,
      ID_TIPO_EQUIPO: parseInt(data.id_tipo_equipo),
      ID_PERSONA: auth.idUser, // persona que lo está agregando
    };
    await onCreate(nuevoModelo);
    onClose();
  };

  return (
    <Modal show onHide={onClose} backdrop="static" keyboard={false} centered>
      {!isLoading && (
        <Modal.Header closeButton className="ag-ce-modal-header">
          <Modal.Title>Añadir modelo de equipo</Modal.Title>
        </Modal.Header>
      )}

      <Modal.Body className="ag-ce-modal-body">
        {isLoading ? (
          <div className="delete-loading-wrapper">
            <p className="add-modal-message">Agregando modelo de equipo...</p>
            <Loading />
          </div>
        ) : (
          <Form className="ag-ce-full-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <Form.Group className="mb-3">
              <Form.Label>Nombre *</Form.Label>
              <Form.Control
                type="text"
                placeholder="Ej: ThinkPad T14"
                {...register("nombre", {
                  required: "Se requiere un nombre.",
                  pattern: {
                    value: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\s_-]{5,50}$/,
                    message:
                      "Debe tener entre 5 y 50 caracteres alfanuméricos.",
                  },
                })}
                isInvalid={isSubmitted && !!errors.nombre}
              />
              <Form.Control.Feedback type="invalid">
                {errors.nombre?.message}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Marca *</Form.Label>
              <Form.Control
                type="text"
                placeholder="Ej: Lenovo"
                {...register("marca", {
                  required: "Se requiere la marca.",
                  pattern: {
                    value: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\s_-]{2,30}$/,
                    message:
                      "Debe tener entre 2 y 30 caracteres alfanuméricos.",
                  },
                })}
                isInvalid={isSubmitted && !!errors.marca}
              />
              <Form.Control.Feedback type="invalid">
                {errors.marca?.message}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Modelo *</Form.Label>
              <Form.Control
                type="text"
                placeholder="Ej: T14 Gen 2"
                {...register("modelo", {
                  required: "Se requiere el modelo del equipo.",
                  pattern: {
                    value: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\s_-]{2,30}$/,
                    message:
                      "Debe tener entre 2 y 30 caracteres alfanuméricos.",
                  },
                })}
                isInvalid={isSubmitted && !!errors.modelo}
              />
              <Form.Control.Feedback type="invalid">
                {errors.modelo?.message}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Descripción *</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Describa el modelo brevemente"
                {...register("descripcion", {
                  required: "Se requiere una descripción.",
                  pattern: {
                    value: /^(\b[\wÀ-ÿñÑ]+\b[\s]*){3,}$/,
                    message:
                      "Debe tener mínimo 3 palabras.",
                  },
                })}
                isInvalid={isSubmitted && !!errors.descripcion}
              />
              <Form.Control.Feedback type="invalid">
                {errors.descripcion?.message}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Tipo de equipo</Form.Label>
              <Form.Select
                {...register("id_tipo_equipo", {
                  required: "Debe seleccionar un tipo de equipo.",
                })}
                isInvalid={isSubmitted && !!errors.id_tipo_equipo}
              >
                <option value="">Seleccione una opción</option>
                {[...typesEquipMap.entries()].map(([id, nombre]) => (
                  <option key={id} value={id}>
                    {nombre}
                  </option>
                ))}
              </Form.Select>
              <Form.Control.Feedback type="invalid">
                {errors.id_tipo_equipo?.message}
              </Form.Control.Feedback>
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

export default AddModelModal;
