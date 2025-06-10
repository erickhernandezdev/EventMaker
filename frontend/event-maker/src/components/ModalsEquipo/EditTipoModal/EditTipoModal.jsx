import Modal from 'react-bootstrap/Modal';
import { useForm } from "react-hook-form";
import { Form, FormGroup, Button } from "react-bootstrap";
import "./EditTipoModal.css";
import Loading from "../../Loading/Loading";

const editTipoEquipoModal = ({
  formData,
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

  // REGEX PARA VALIDAR FIELDS
  const name_regex = /^[a-zA-Z0-9 ,._\/]{5,20}$/;
  const desc_regex = /^[a-zA-Z0-9 ,._\/]{3,50}$/;

  return (
    <Modal show onHide={onClose} backdrop="static" keyboard={false} centered>
      {!isLoading && (
        <Modal.Header closeButton>
          <Modal.Title>Editar tipo de equipo</Modal.Title>
        </Modal.Header>
      )}
      <Form
        onSubmit={handleSubmit((data) => onSave(data))}
        className="ed-ce-full-form"
        noValidate
      >
        {isLoading ? (
          <div className="delete-loading-wrapper">
            <p className="add-modal-message">
              Editando tipo de equipo...
            </p>
            <Loading />
          </div>
        ) : (
          <Modal.Body className="ed-ce-modal-body">
            {/* NOMBRE */}
            <FormGroup>
              <Form.Label>Nombre</Form.Label>
              <Form.Control
                type="text"
                id="nombre"
                {...register("NOMBRE", {
                  required: "El nombre es obligatorio",
                  pattern: {
                    value: name_regex,
                    message: "Debe tener entre 5 y 20 caracteres alfanuméricos."
                  },
                })}
                isInvalid={isSubmitted && !!errors.NOMBRE}
              />
              {errors.NOMBRE && (
                <Form.Text className="text-danger">{errors.NOMBRE.message}</Form.Text>
              )}
            </FormGroup>


            {/* DESCRIPCION */}
            <FormGroup>
              <Form.Label>Descripcion</Form.Label>
              <Form.Control
                type="text"
                id="descripcion"
                {...register("DESCRIPCION", {
                  required: "La descripcion es obligatoria",
                  pattern: {
                    value: desc_regex,
                    message: "Debe tener entre 3 y 50 caracteres alfanuméricos."
                  },
                })}
                isInvalid={isSubmitted && !!errors.DESCRIPCION}
              />
              {errors.DESCRIPCION && (
                <Form.Text className="text-danger">{errors.DESCRIPCION.message}</Form.Text>
              )}
            </FormGroup>
          </Modal.Body>
        )}
        {!isLoading && (
          <Modal.Footer className="ag-ce-modal-buttons">
            <Button variant="ag-ce-secondary" onClick={onClose}>
              Cancelar
            </Button>
            <Button variant="ag-ce-primary" onClick={() => document.querySelector('form')?.requestSubmit()}>
              Editar
            </Button>
          </Modal.Footer>
        )}
      </Form>
    </Modal >
  );
};

export default editTipoEquipoModal;
