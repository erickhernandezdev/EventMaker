import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { Button, Form } from 'react-bootstrap';
import "./AddTipoModal.css";
import Loading from '../../Loading/Loading';

function AddTipoModal({ onClose, onCreate, isLoading }) {
  // Campos
  const [nombreEquipo, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');

  // Validación
  const [errores, setErrores] = useState({});
  const [showToast, setShowToast] = useState(false);

  const validarCampos = () => {
    const nuevosErrores = {};

    if (!nombreEquipo.trim()) {
      nuevosErrores.nombreEquipo = 'El nombre es obligatorio.';
    } else if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/.test(nombreEquipo.trim())) {
      nuevosErrores.nombreEquipo = 'El nombre solo puede contener letras y espacios.';
    }

    if (!descripcion || descripcion.length < 3) {
      nuevosErrores.descripcion = 'Debe tener mínimo 3 caracteres.';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = async () => {
    if (!validarCampos()) return;

    const nuevoTipo = {
      NOMBRE: nombreEquipo,
      DESCRIPCION: descripcion
    };

    await onCreate(nuevoTipo);
    setTimeout(() => {
      onClose();
    }, 200);
  };

  return (
    <>
      <Modal show onHide={onClose} backdrop="static" keyboard={false}>
        {!isLoading && (
          <Modal.Header closeButton>
            <Modal.Title>Añadir tipo de equipo </Modal.Title>
          </Modal.Header>
        )}

        <Modal.Body>
          {isLoading ? (
            <div className="delete-loading-wrapper">
              <p className="add-modal-message">Agregando tipo de equipo...</p>
              <Loading />
            </div>
          ) : (
            <Form>
              <Form.Group controlId="nombreEquipo" className="mb-3">
                <Form.Label>Nombre del Tipo de Equipo *</Form.Label>
                <Form.Control
                  type="text"
                  value={nombreEquipo}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Ej: Proyector"
                  isInvalid={!!errores.nombreEquipo}
                />
                <Form.Control.Feedback type="invalid">
                  {errores.nombreEquipo}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group controlId="descripcion" className="mb-3">
                <Form.Label>Descripción * </Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  placeholder="Ideal para visualizar videos y presentaciones."
                  isInvalid={!!errores.descripcion}
                />
                <Form.Control.Feedback type="invalid">
                  {errores.descripcion}
                </Form.Control.Feedback>
              </Form.Group>
            </Form>
          )}
        </Modal.Body>


        {!isLoading && (
          <Modal.Footer className="modal-buttons">
            <Button className="btn-left-edit" variant="secondary" onClick={onClose}>
              Cancelar
            </Button>
            <Button className="btn-right-edit" variant="primary" onClick={handleSubmit}>
              Agregar
            </Button>
          </Modal.Footer>
        )}
      </Modal>
    </>
  );
}

export default AddTipoModal;
