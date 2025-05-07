import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { Button, Form } from 'react-bootstrap';
import "./AddAdminModal.css";

function Add_modal({ onClose, onCreate }) {
  // Estados para cada campo
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [primerNombre, setPrimerNombre] = useState('');
  const [segundoNombre, setSegundoNombre] = useState('');
  const [primerApellido, setPrimerApellido] = useState('');
  const [segundoApellido, setSegundoApellido] = useState('');
  const [documento, setDocumento] = useState('');
  const [fechaNacimiento, setFechaNacimiento] = useState('');
  const [telefono, setTelefono] = useState('');
  const [direccion, setDireccion] = useState('');
  const [estado, setEstado] = useState('A');
  const [rol, setRol] = useState('A');

  const handleSubmit = async () => {
    const nuevoAdmin = {
      CORREO_ELECTRONICO: correo,
      HASH_CONTRASENA: contrasena,
      PRIMER_NOMBRE: primerNombre,
      SEGUNDO_NOMBRE: segundoNombre,
      PRIMER_APELLIDO: primerApellido,
      SEGUNDO_APELLIDO: segundoApellido,
      DOCUMENTO_IDENTIDAD: documento,
      FECHA_NACIMIENTO: fechaNacimiento,
      TELEFONO_CONTACTO: telefono,
      DIRECCION_RESIDENCIA: direccion,
      FECHA_REGISTRO: new Date().toISOString(), // Fecha automática
      ESTADO: estado,
      ID_ROL_USUARIO: rol
    };
    
    await onCreate(nuevoAdmin);
    onClose();
  };

  return (
    <Modal show onHide={onClose} backdrop="static" keyboard={false}>
      <Modal.Header closeButton>
        <Modal.Title>Añadir Administrador</Modal.Title>
      </Modal.Header>
      
      <Modal.Body>
        <Form className='full-form'>
          {/* Sección de credenciales */}
          <div className="row">
            <Form.Group controlId="correo" className="col-md-6">
              <Form.Label>Correo electrónico</Form.Label>
              <Form.Control
                type="email"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                placeholder="ejemplo@dominio.com"
              />
            </Form.Group>

            <Form.Group controlId="contrasena" className="col-md-6">
              <Form.Label>Contraseña</Form.Label>
              <Form.Control
                type="password"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                placeholder="••••••••"
              />
            </Form.Group>
          </div>

          {/* Sección de nombres */}
          <div className="row mt-3">
            <Form.Group controlId="primerNombre" className="col-md-6">
              <Form.Label>Primer nombre</Form.Label>
              <Form.Control
                type="text"
                value={primerNombre}
                onChange={(e) => setPrimerNombre(e.target.value)}
              />
            </Form.Group>

            <Form.Group controlId="segundoNombre" className="col-md-6">
              <Form.Label>Segundo nombre</Form.Label>
              <Form.Control
                type="text"
                value={segundoNombre}
                onChange={(e) => setSegundoNombre(e.target.value)}
              />
            </Form.Group>
          </div>

          {/* Sección de apellidos */}
          <div className="row mt-3">
            <Form.Group controlId="primerApellido" className="col-md-6">
              <Form.Label>Primer apellido</Form.Label>
              <Form.Control
                type="text"
                value={primerApellido}
                onChange={(e) => setPrimerApellido(e.target.value)}
              />
            </Form.Group>

            <Form.Group controlId="segundoApellido" className="col-md-6">
              <Form.Label>Segundo apellido</Form.Label>
              <Form.Control
                type="text"
                value={segundoApellido}
                onChange={(e) => setSegundoApellido(e.target.value)}
              />
            </Form.Group>
          </div>

          {/* Sección de datos personales */}
          <div className="row mt-3">
            <Form.Group controlId="documento" className="col-md-6">
              <Form.Label>Documento de identidad</Form.Label>
              <Form.Control
                type="text"
                value={documento}
                onChange={(e) => setDocumento(e.target.value)}
                placeholder="1234567890"
              />
            </Form.Group>

            <Form.Group controlId="fechaNacimiento" className="col-md-6">
              <Form.Label>Fecha de nacimiento</Form.Label>
              <Form.Control
                type="date"
                value={fechaNacimiento}
                onChange={(e) => setFechaNacimiento(e.target.value)}
              />
            </Form.Group>
          </div>

          {/* Sección de contacto */}
          <div className="row mt-3">
            <Form.Group controlId="telefono" className="col-md-6">
              <Form.Label>Teléfono</Form.Label>
              <Form.Control
                type="tel"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                placeholder="8888-8888"
              />
            </Form.Group>

            <Form.Group controlId="direccion" className="col-md-6">
              <Form.Label>Dirección</Form.Label>
              <Form.Control
                type="text"
                value={direccion}
                onChange={(e) => setDireccion(e.target.value)}
                placeholder="Ciudad, País"
              />
            </Form.Group>
          </div>

          {/* Selectores de estado y rol */}
          <div className="row mt-3">
            <Form.Group controlId="estado" className="col-md-6">
              <Form.Label>Estado</Form.Label>
              <Form.Select
                value={estado}
                onChange={(e) => setEstado(e.target.value)}
              >
                <option value="A">Activo</option>
                <option value="I">Inactivo</option>
              </Form.Select>
            </Form.Group>

            <Form.Group controlId="rol" className="col-md-6">
              <Form.Label>Rol</Form.Label>
              <Form.Select
                value={rol}
                onChange={(e) => setRol(e.target.value)}
              >
                <option value="A">Administrador</option>
                <option value="S">Supervisor</option>
                <option value="U">Usuario regular</option>
              </Form.Select>
            </Form.Group>
          </div>
        </Form>
      </Modal.Body>

      <Modal.Footer className="modal-buttons">
        <Button variant="secondary" onClick={onClose}>
          Cancelar
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          Crear Administrador
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default Add_modal;
