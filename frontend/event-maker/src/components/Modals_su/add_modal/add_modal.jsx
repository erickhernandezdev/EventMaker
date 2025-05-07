import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { Button, Form } from 'react-bootstrap';
import "./add_modal.css";

function Add_modal({ onClose, onCreate }) {
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [distrito, setDistrito] = useState('');

  const handleSubmit = async () => {
    const nuevoCentro = {
      NOMBRE: nombre,
      DESCRIPCION: descripcion,
      ID_DISTRITO: distrito,
      ID_PERSONA: 1
    };
    await onCreate(nuevoCentro);
    onClose();
  };

  return (
    <Modal show onHide={onClose} backdrop="static" keyboard={false}>
      <Modal.Header closeButton>
        <Modal.Title>Añadir Centro</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form className='full-form'>
          <Form.Group controlId="nombre">
            <Form.Label>Nombre</Form.Label>
            <Form.Control
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ingrese el nombre del centro"
            />
          </Form.Group>

          <Form.Group controlId="descripcion" className="mt-3">
            <Form.Label>Descripción</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Ingrese una descripción"
            />
          </Form.Group>

          <Form.Group controlId="distrito" className="mt-3">
            <Form.Label>ID Distrito</Form.Label>
            <Form.Control
              type="text"
              value={distrito}
              onChange={(e) => setDistrito(e.target.value)}
              placeholder="Ingrese el ID del distrito"
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer className="modal-buttons">
        <Button variant="secondary" onClick={onClose}>
          Cancelar
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          Crear
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default Add_modal;
