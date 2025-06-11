import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from 'react-bootstrap';
import Loading from "../../../Loading/Loading";
import "./editEquipoModal.css"; // Asegúrate de que este CSS exista o adáptalo

// 1. Importa las funciones de la API y el hook de autenticación
import { useAuth } from '../../../../context/AuthContext';
import { getAllCentros } from '../../../../api/centroEventos';
import { getAllSalas } from '../../../../api/salas';
import { getAllModelosEquipo } from '../../../../api/modelosEquipo';

// La prop 'entity' contiene los datos iniciales del equipo a editar
function EditEquipoModal({ entity, onClose, onSave, isLoading }) {
  // --- GUARD CLAUSE ---
  // Si no se pasa una entidad, no se renderiza nada para evitar errores
  if (!entity) {
    return null;
  }
  
  // 2. Obtiene el ID del usuario logueado
  const { auth } = useAuth();
  const idUsuarioLogueado = auth?.idUser;

  // 3. Estado local del formulario, inicializado con los datos del equipo que se está editando
  const [formData, setFormData] = useState(entity);
  
  // --- Estados para las listas de los dropdowns ---
  const [centros, setCentros] = useState([]);
  const [salas, setSalas] = useState([]);
  const [modelos, setModelos] = useState([]);
  const [dropdownsLoading, setDropdownsLoading] = useState(true);
  const [errors, setErrors] = useState({});

  // 4. useEffect para cargar los datos de los dropdowns cuando el modal aparece
  useEffect(() => {
    const fetchDropdownData = async () => {
      try {
        const [centrosData, salasData, modelosData] = await Promise.all([
          getAllCentros(),
          getAllSalas(), // Cargamos todas las salas al inicio
          getAllModelosEquipo()
        ]);
        setCentros(centrosData || []);
        setSalas(salasData || []);
        setModelos(modelosData.modelos || modelosData || []);
      } catch (error) {
        console.error("Error cargando datos para los dropdowns:", error);
      } finally {
        setDropdownsLoading(false);
      }
    };
    fetchDropdownData();
  }, []); // Se ejecuta solo una vez

  // Función para manejar los cambios en cualquier campo del formulario
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Función para manejar los checkboxes
  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: checked ? 1 : 0 }));
  };
  
  // 5. Al guardar, se envía el estado local del formulario actualizado
  const handleSaveClick = () => {
    // Aquí puedes añadir tu lógica de validación si es necesario
    const dataToSave = {
      ...formData,
      ID_PERSONA: idUsuarioLogueado, // Se actualiza con el ID del usuario que edita
    };
    onSave(dataToSave);
  };

  const filteredSalas = formData.ID_CENTRO_EVENTOS
    ? salas.filter(sala => sala.ID_CENTRO_EVENTOS == formData.ID_CENTRO_EVENTOS)
    : [];

  return (
    // Se usa el componente Modal de react-bootstrap
    <Modal show onHide={onClose} backdrop="static" keyboard={false}>
      <Modal.Header closeButton>
        <Modal.Title>Modificar Equipo Físico</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {isLoading || dropdownsLoading ? (
          <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '200px' }}>
            <Loading />
          </div>
        ) : (
          <Form>
            {/* Serie del Dispositivo */}
            <Form.Group controlId="serieDispositivo" className="mb-3">
              <Form.Label>Número de Serie</Form.Label>
              <Form.Control
                type="text"
                name="SERIE_DISPOSITIVO"
                value={formData.SERIE_DISPOSITIVO ?? ''}
                onChange={handleChange}
              />
            </Form.Group>

            {/* Checkboxes */}
            <div className="checkbox-container">
              <Form.Check 
                type="checkbox"
                id="disponible"
                label="Disponible"
                name="DISPONIBLE"
                checked={formData.DISPONIBLE === 1}
                onChange={handleCheckboxChange}
                className="form-check-sm" // Clase para el tamaño
              />
              <Form.Check 
                type="checkbox"
                id="paraServicio"
                label="Para Servicio"
                name="PARA_SERVICIO"
                checked={formData.PARA_SERVICIO === 1}
                onChange={handleCheckboxChange}
                className="form-check-sm" // Clase para el tamaño
              />
            </div>
            
            {/* Dropdowns */}
            <Form.Group controlId="idCentroEventos" className="mb-3">
              <Form.Label>Centro de Eventos</Form.Label>
              <Form.Select
                name="ID_CENTRO_EVENTOS"
                value={formData.ID_CENTRO_EVENTOS}
                onChange={handleChange}
              >
                <option value="">Seleccione un centro...</option>
                {centros.map(centro => (
                  <option key={centro.ID_CENTRO_EVENTOS} value={centro.ID_CENTRO_EVENTOS}>
                    {centro.NOMBRE}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group controlId="idSala" className="mb-3">
              <Form.Label>Sala (opcional)</Form.Label>
              <Form.Select
                name="ID_SALA"
                value={formData.ID_SALA ?? ''}
                onChange={handleChange}
                disabled={!formData.ID_CENTRO_EVENTOS}
              >
                <option value="">{formData.ID_CENTRO_EVENTOS ? 'Seleccione una sala...' : 'Primero elija un centro'}</option>
                {filteredSalas.map(sala => (
                  <option key={sala.ID_SALA} value={sala.ID_SALA}>
                    {sala.NOMBRE}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group controlId="idModeloEquipo" className="mb-3">
              <Form.Label>Modelo de Equipo</Form.Label>
              <Form.Select
                name="ID_MODELO_EQUIPO"
                value={formData.ID_MODELO_EQUIPO}
                onChange={handleChange}
              >
                <option value="">Seleccione un modelo...</option>
                {modelos.map(modelo => (
                  <option key={modelo.ID_MODELO_EQUIPO} value={modelo.ID_MODELO_EQUIPO}>
                    {modelo.NOMBRE}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Form>
        )}
      </Modal.Body>

      {(!isLoading && !dropdownsLoading) && (
        <Modal.Footer className="modal-buttons">
          <Button variant="secondary" onClick={onClose}>Cancelar</Button>
          <Button variant="primary" onClick={handleSaveClick}>Guardar Cambios</Button>
        </Modal.Footer>
      )}
    </Modal>
  );
};

export default EditEquipoModal;