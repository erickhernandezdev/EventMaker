import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import "./add_modal.css"; // Asegúrate de importar el CSS correcto

const EditAdminModal = ({ formData, onChange, onClose, onSave }) => {
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    const requiredFields = [
      "CORREO_ELECTRONICO",
      "PRIMER_NOMBRE",
      "PRIMER_APELLIDO",
      "DOCUMENTO_IDENTIDAD",
      "FECHA_NACIMIENTO",
      "TELEFONO_CONTACTO",
      "DIRECCION_RESIDENCIA"
    ];

    requiredFields.forEach((field) => {
      if (!formData[field] || formData[field].trim() === "") {
        newErrors[field] = "Este campo es obligatorio";
      }
    });

    if (
      formData.CORREO_ELECTRONICO &&
      !/^\S+@\S+\.\S+$/.test(formData.CORREO_ELECTRONICO)
    ) {
      newErrors.CORREO_ELECTRONICO = "Correo electrónico inválido";
    }

    if (
      formData.TELEFONO_CONTACTO &&
      !/^\d+$/.test(formData.TELEFONO_CONTACTO)
    ) {
      newErrors.TELEFONO_CONTACTO = "El teléfono debe tener solo números";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const renderInput = (label, name, type = "text") => (
    <div className="form-group">
      <Form.Label htmlFor={name}>{label}</Form.Label>
      <Form.Control
        type={type}
        id={name}
        name={name}
        value={formData[name]}
        onChange={onChange}
        isInvalid={!!errors[name]}
      />
      <Form.Control.Feedback type="invalid">
        {errors[name]}
      </Form.Control.Feedback>
    </div>
  );

  return (
    <Modal
      show
      onHide={onClose}
      backdrop="static"
      keyboard={false}
      size="lg"
      dialogClassName="modal-90w"
    >
      <Modal.Header closeButton>
        <Modal.Title className="modal-title">Modificar Administrador</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form className="full-form">
          {renderInput("Correo Electrónico", "CORREO_ELECTRONICO", "email")}
          {renderInput("Primer Nombre", "PRIMER_NOMBRE")}
          {renderInput("Segundo Nombre", "SEGUNDO_NOMBRE")}
          {renderInput("Primer Apellido", "PRIMER_APELLIDO")}
          {renderInput("Segundo Apellido", "SEGUNDO_APELLIDO")}
          {renderInput("Documento de Identidad", "DOCUMENTO_IDENTIDAD")}
          {renderInput("Fecha de Nacimiento", "FECHA_NACIMIENTO", "date")}
          {renderInput("Teléfono", "TELEFONO_CONTACTO")}
          {renderInput("Dirección de Residencia", "DIRECCION_RESIDENCIA")}

          <div className="modal-buttons">
            <Button variant="secondary" onClick={onClose}>
              Cancelar
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                if (validateForm()) {
                  onSave();
                }
              }}
            >
              Guardar
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default EditAdminModal;
