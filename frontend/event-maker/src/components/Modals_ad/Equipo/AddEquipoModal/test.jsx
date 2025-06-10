import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { Button, Form } from 'react-bootstrap';
import "./AddEquipoModal.css";
import Loading from '../../../Loading/Loading';

function AddEquipoModal({ onClose, onCreate, isLoading, centros, modelos, responsables }) {
  // Campos del equipo físico
  const [serieDispositivo, setSerieDispositivo] = useState('');
  const [disponible, setDisponible] = useState(0);
  const [paraServicio, setParaServicio] = useState(0);
  const [idCentroEventos, setIdCentroEventos] = useState('');
  const [idSala, setIdSala] = useState('');
  const [idPersona, setIdPersona] = useState('');
  const [idModeloEquipo, setIdModeloEquipo] = useState('');

  // Validación
  const [errores, setErrores] = useState({});

  const validarCampos = () => {
    const nuevosErrores = {};

    if (!serieDispositivo || serieDispositivo.length < 3) {
      nuevosErrores.serieDispositivo = 'El número de serie debe tener al menos 3 caracteres.';
    }

    if (!idCentroEventos) {
      nuevosErrores.idCentroEventos = 'Debe seleccionar un centro de eventos.';
    }

    if (!idModeloEquipo) {
      nuevosErrores.idModeloEquipo = 'Debe seleccionar un modelo de equipo.';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = async () => {
    if (!validarCampos()) return;

    const nuevoEquipo = {
      SERIE_DISPOSITIVO: serieDispositivo,
      DISPONIBLE: disponible,
      PARA_SERVICIO: paraServicio,
      ID_CENTRO_EVENTOS: idCentroEventos,
      ID_SALA: idSala || null,
      ID_PERSONA: idPersona || null,
      ID_MODELO_EQUIPO: idModeloEquipo,
    };

    await onCreate(nuevoEquipo);
    setTimeout(() => {
      onClose();
    }, 200);
  };

  return (
    <>
      <Modal show onHide={onClose} backdrop="static" keyboard={false}>
        {!isLoading && (
          <Modal.Header closeButton>
            <Modal.Title>Agregar Equipo Físico</Modal.Title>
          </Modal.Header>
        )}

        <Modal.Body>
          {isLoading ? (
            <div className="delete-loading-wrapper">
              <p className="add-modal-message">
                Agregando Equipo...
              </p>
              <Loading />
            </div>
          ) : (
            <Form className='full-form'>
              {/* Serie del dispositivo */}
              <Form.Group controlId="serieDispositivo" className="mb-3">
                <Form.Label>Número de Serie</Form.Label>
                <Form.Control
                  type="text"
                  value={serieDispositivo}
                  onChange={(e) => setSerieDispositivo(e.target.value)}
                  placeholder="Ingrese el número de serie"
                  isInvalid={!!errores.serieDispositivo}
                />
                <Form.Control.Feedback type="invalid">
                  {errores.serieDispositivo}
                </Form.Control.Feedback>
              </Form.Group>

              {/* Disponibilidad y uso */}
              <div className="row mb-3">
                <Form.Group controlId="paraServicio" className="col-md-12">
                  <Form.Label>Para Servicio</Form.Label>
                  <Form.Select
                    value={paraServicio}
                    onChange={(e) => setParaServicio(parseInt(e.target.value))}
                  >
                    <option value={1}>Sí</option>
                    <option value={0}>No</option>
                  </Form.Select>
                </Form.Group>
              </div>

              {/* Centro de eventos */}
              <Form.Group controlId="idCentroEventos" className="mb-3">
                <Form.Label>Centro de Eventos</Form.Label>
                <Form.Select
                  value={idCentroEventos}
                  onChange={(e) => setIdCentroEventos(e.target.value)}
                  isInvalid={!!errores.idCentroEventos}
                >
                  <option value="">Seleccione un centro</option>
                  {centros && centros.map(centro => (
                    <option key={centro.ID_CENTRO_EVENTOS} value={centro.ID_CENTRO_EVENTOS}>
                      {centro.NOMBRE}
                    </option>
                  ))}
                </Form.Select>
                <Form.Control.Feedback type="invalid">
                  {errores.idCentroEventos}
                </Form.Control.Feedback>
              </Form.Group>

              {/* Sala (opcional) */}
              <Form.Group controlId="idSala" className="mb-3">
                <Form.Label>Sala (Opcional)</Form.Label>
                <Form.Control
                  type="text"
                  value={idSala}
                  onChange={(e) => setIdSala(e.target.value)}
                  placeholder="ID de la sala (si aplica)"
                />
              </Form.Group>

              {/* Responsable (opcional) */}
              <Form.Group controlId="idPersona" className="mb-3">
                <Form.Label>Responsable (Opcional)</Form.Label>
                <Form.Select
                  value={idPersona}
                  onChange={(e) => setIdPersona(e.target.value)}
                >
                  <option value="">Seleccione un responsable</option>
                  {responsables && responsables.map(responsable => (
                    <option key={responsable.ID_PERSONA} value={responsable.ID_PERSONA}>
                      {responsable.PRIMER_NOMBRE} {responsable.PRIMER_APELLIDO}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>

              {/* Modelo de equipo */}
              <Form.Group controlId="idModeloEquipo" className="mb-3">
                <Form.Label>Modelo de Equipo</Form.Label>
                <Form.Select
                  value={idModeloEquipo}
                  onChange={(e) => setIdModeloEquipo(e.target.value)}
                  isInvalid={!!errores.idModeloEquipo}
                >
                  <option value="">Seleccione un modelo</option>
                  {modelos && modelos.map(modelo => (
                    <option key={modelo.ID_MODELO_EQUIPO} value={modelo.ID_MODELO_EQUIPO}>
                      {modelo.MODELO}
                    </option>
                  ))}
                </Form.Select>
                <Form.Control.Feedback type="invalid">
                  {errores.idModeloEquipo}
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

export default AddEquipoModal;