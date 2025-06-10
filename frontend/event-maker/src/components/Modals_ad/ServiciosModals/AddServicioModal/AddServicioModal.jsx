import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Modal from "react-bootstrap/Modal";
import { Button, Form } from "react-bootstrap";
import "./AddServicioModal.css";
import Loading from "../../../Loading/Loading";
import { useAuth } from "../../../../context/AuthContext";
import { getAllTiposServicios } from "../../../../api/tiposServicios";

function AddServicioModal({ onClose, onCreate, isLoading }) {
  const { auth } = useAuth();
  const idUser = auth?.idUser;
  const [tiposServicios, setTiposServicios] = useState([]);
  const [dropIsLoading, setDropIsLoading] = useState(true);
  const {
    // Registra cada campo del formulario
    register,
    // Maneja la validación del formulario
    handleSubmit,
    // Maneja el estado del formulario
    formState: { errors, isSubmitted },
  } = useForm();

  useEffect(() => {
    async function fetchTipos() {
      try {
        const tipos = await getAllTiposServicios();
        setTiposServicios(tipos);
        setDropIsLoading(false);
      } catch (error) {
        console.error("Error cargando tipos de servicio:", error);
      }
    }
    fetchTipos();
  }, []);

  // Maneja el evento de envío del formulario
  const onSubmit = async (data) => {
    const nuevoServicio = {
      NOMBRE: data.nombre,
      DESCRIPCION: data.descripcion,
      PRECIO_UNIDAD_SERVICIO: data.precio,
      ID_PERSONA: idUser,
      ID_TIPO_SERVICIO: data.id_tipo_servicio,
    };
    await onCreate(nuevoServicio);
    onClose();
  };

  return (
    <Modal show onHide={onClose} backdrop="static" keyboard={false} centered>
      {!isLoading && (
        <Modal.Header closeButton className="ag-ce-modal-header">
          <Modal.Title>Añadir Servicio Adicional</Modal.Title>
        </Modal.Header>
      )}

      <Modal.Body className="ag-ce-modal-body">
        {isLoading ? (
          <div className="delete-loading-wrapper">
            <p className="add-modal-message">Agregando servicio...</p>
            <Loading />
          </div>
        ) : (
          <Form
            className="ag-ce-full-form"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            <Form.Group controlId="nombre" className="ag-ce-form-group">
              <Form.Label className="fs-6">Nombre</Form.Label>
              <Form.Control
                type="text"
                placeholder="Ingrese el nombre del servicio adicional"
                {...register("nombre", {
                  required: "Se requiere un nombre.",
                  pattern: {
                    value: /^[a-zA-Z0-9 ]{8,20}$/,
                    message:
                      "Debe tener entre 8 y 20 caracteres alfanuméricos.",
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
              <Form.Label className="fs-6">Descripción</Form.Label>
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

            <Form.Group controlId="precio" className="ag-ce-form-group">
              <Form.Label className="fs-6">Precio</Form.Label>
              <Form.Control
                type="text"
                placeholder="Ingrese el precio del servicio"
                {...register("precio", {
                  required: "Se requiere un precio.",
                  pattern: {
                    value: /^\d{3,}$/,
                    message:
                      "Debe tener entre 8 y 20 caracteres alfanuméricos.",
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

            <Form.Group controlId="tipo_servicio" className="mt-3">
              <Form.Label className="fs-6">Tipo Servicio</Form.Label>
              <Form.Select
                {...register("id_tipo_servicio", {
                  required: "Se requiere el ID del tipo de servicio.",
                  pattern: {
                    value: /^[0-9]+$/,
                    message: "Debe ser un número válido.",
                  },
                })}
                isInvalid={isSubmitted && !!errors.id_tipo_servicio}
                disabled={dropIsLoading}
              >
                {dropIsLoading ? (
                  <option>Cargando tipos de servicio...</option>
                ) : (
                  <>
                    <option value="">Seleccione...</option>
                    {tiposServicios.map((tipo) => (
                      <option
                        key={tipo.ID_TIPO_SERVICIO}
                        value={tipo.ID_TIPO_SERVICIO}
                      >
                        {tipo.NOMBRE}
                      </option>
                    ))}
                  </>
                )}
              </Form.Select>
              {isSubmitted && errors.tipo_servicio && (
                <Form.Text className="text-danger">
                  {errors.tipo_servicio.message}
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

export default AddServicioModal;
