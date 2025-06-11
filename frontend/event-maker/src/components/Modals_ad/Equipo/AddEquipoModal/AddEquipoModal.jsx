import { useEffect, useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { Button, Form } from 'react-bootstrap';
import "./AddEquipoModal.css";
import Loading from '../../../Loading/Loading';

// 1. Se importa el hook useAuth para obtener el usuario logueado
import { useAuth } from '../../../../context/AuthContext'; 

// Se importan las funciones para los dropdowns (se elimina la de personas)
import { getAllCentros } from '../../../../api/centroEventos';
import { getAllSalas } from '../../../../api/salas';
import { getAllModelosEquipo } from '../../../../api/modelosEquipo';

function AddEquipoModal({ onClose, onCreate, isLoading }) {
  // 2. Se obtiene el ID del usuario logueado desde el contexto
  const { auth } = useAuth();
  const idUsuarioLogueado = auth?.idUser;

  // Estados del formulario
  const [serieDispositivo, setSerieDispositivo] = useState('');
  const [paraServicio, setParaServicio] = useState(0);
  const [idCentroEventos, setIdCentroEventos] = useState('');
  const [idSala, setIdSala] = useState('');
  // Se elimina el estado 'idPersona'
  const [idModeloEquipo, setIdModeloEquipo] = useState('');
  const [errores, setErrores] = useState({});

  // Estados para las listas de los dropdowns
  const [centrosEventos, setCentrosEventos] = useState([]);
  const [salas, setSalas] = useState([]);
  // Se elimina el estado 'personas'
  const [modeloEquipos, setModelosEquipos] = useState([]);
  const [dropdownsLoading, setDropdownsLoading] = useState(true);

  // 3. Se limpia el useEffect para no cargar la lista de todas las personas
  useEffect(() => {
    async function fetchDropdownData() {
      try {
        const [centros, salas, modelos] = await Promise.all([
          getAllCentros(),
          getAllSalas(),
          getAllModelosEquipo()
        ]);

        setCentrosEventos(centros || []);
        setSalas(salas || []);
        setModelosEquipos(modelos.modelos || modelos || []);

      } catch (error) {
        console.error("Error cargando datos de dropdown:", error);
        setCentrosEventos([]);
        setSalas([]);
        setModelosEquipos([]);
      } finally {
        setDropdownsLoading(false);
      }
    }
    fetchDropdownData();
  }, []);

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
    
    // 4. Se actualiza el objeto a crear para usar el ID del usuario logueado
    const nuevoEquipo = {
      SERIE_DISPOSITIVO: serieDispositivo,
      DISPONIBLE: 1, // Por defecto, un equipo nuevo está disponible
      PARA_SERVICIO: paraServicio,
      ID_CENTRO_EVENTOS: idCentroEventos,
      ID_SALA: idSala || null,
      ID_PERSONA: idUsuarioLogueado || null, // Se asigna el usuario del contexto
      ID_MODELO_EQUIPO: idModeloEquipo,
    };
    await onCreate(nuevoEquipo);
    onClose();
  };

  return (
    <Modal show onHide={onClose} backdrop="static" keyboard={false}>
      <Modal.Header closeButton>
        <Modal.Title>Agregar Equipo Físico</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {isLoading || dropdownsLoading ? (
          <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '200px' }}>
            <p className="add-modal-message me-3">Cargando...</p>
            <Loading />
          </div>
        ) : (
          <Form className='full-form'>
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

            <Form.Group controlId="paraServicio" className="mb-3">
              <Form.Label>¿Está en servicio?</Form.Label>
              <Form.Select
                value={paraServicio}
                onChange={(e) => setParaServicio(Number(e.target.value))}
              >
                <option value={0}>No</option>
                <option value={1}>Sí</option>
              </Form.Select>
            </Form.Group>

            <Form.Group controlId="idCentroEventos" className="mb-3">
              <Form.Label>Centro de Eventos</Form.Label>
              <Form.Select
                value={idCentroEventos}
                onChange={(e) => setIdCentroEventos(e.target.value)}
                isInvalid={!!errores.idCentroEventos}
              >
                <option value="">Seleccione un centro...</option>
                {centrosEventos.map(centro => (
                  <option key={centro.ID_CENTRO_EVENTOS} value={centro.ID_CENTRO_EVENTOS}>
                    {centro.NOMBRE}
                  </option>
                ))}
              </Form.Select>
              <Form.Control.Feedback type="invalid">
                {errores.idCentroEventos}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group controlId="idSala" className="mb-3">
              <Form.Label>Sala (opcional)</Form.Label>
              <Form.Select
                value={idSala}
                onChange={(e) => setIdSala(e.target.value)}
                disabled={!idCentroEventos} // Se deshabilita si no hay centro seleccionado
              >
                <option value="">{idCentroEventos ? 'Seleccione una sala...' : 'Primero elija un centro'}</option>
                {salas
                  .filter(sala => sala.ID_CENTRO_EVENTOS == idCentroEventos) // Filtra salas por centro
                  .map(sala => (
                  <option key={sala.ID_SALA} value={sala.ID_SALA}>
                    {sala.NOMBRE}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            {/* 5. El campo para seleccionar Persona Responsable se elimina del formulario */}

            <Form.Group controlId="idModeloEquipo" className="mb-3">
              <Form.Label>Modelo de Equipo</Form.Label>
              <Form.Select
                value={idModeloEquipo}
                onChange={(e) => setIdModeloEquipo(e.target.value)}
                isInvalid={!!errores.idModeloEquipo}
              >
                <option value="">Seleccione un modelo...</option>
                {modeloEquipos.map(modelo => (
                  <option key={modelo.ID_MODELO_EQUIPO} value={modelo.ID_MODELO_EQUIPO}>
                    {modelo.NOMBRE}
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

      {(!isLoading && !dropdownsLoading) && (
        <Modal.Footer className="modal-buttons">
          <Button variant="secondary" onClick={onClose}>Cancelar</Button>
          <Button variant="primary" onClick={handleSubmit}>Agregar</Button>
        </Modal.Footer>
      )}
    </Modal>
  );
}

export default AddEquipoModal;