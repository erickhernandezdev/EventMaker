import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { Button, Form } from 'react-bootstrap';
import "./AddAdminModal.css";
import Loading from '../../Loading/Loading';

function Add_modal({ onClose, onCreate, isLoading }) {
  // Campos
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

  // Validación
  const [errores, setErrores] = useState({});
  const [showToast, setShowToast] = useState(false);

  const validarCampos = () => {
    const nuevosErrores = {};

    if (!correo || !/^[^@]+@[^@]+\.[^@]+$/.test(correo)) {
      nuevosErrores.correo = 'Ingrese un correo válido.';
    }

    if (
      !contrasena ||
      !/(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}/.test(contrasena)
    ) {
      nuevosErrores.contrasena =
        'La contraseña debe tener al menos 8 caracteres, una mayúscula, una letra, un número y un carácter especial.';
    }

    if (!primerNombre || primerNombre.length < 3) {
      nuevosErrores.primerNombre = 'Mínimo 3 caracteres.';
    }

    if (!primerApellido || primerApellido.length < 3) {
      nuevosErrores.primerApellido = 'Mínimo 3 caracteres.';
    }

    if (!documento || !/^\d{9}$/.test(documento)) {
      nuevosErrores.documento = 'La cédula debe tener exactamente 9 dígitos.';
    }

    if (!fechaNacimiento) {
      nuevosErrores.fechaNacimiento = 'Este campo es obligatorio.';
    } else {
      const fecha = new Date(fechaNacimiento);
      const hoy = new Date();

      const fechaMinima = new Date('1900-01-01');
      const edadMinima = new Date(hoy.getFullYear() - 18, hoy.getMonth(), hoy.getDate());

      if (fecha < fechaMinima) {
        nuevosErrores.fechaNacimiento = 'La fecha no puede ser anterior a 1900.';
      } else if (fecha > edadMinima) {
        nuevosErrores.fechaNacimiento = 'Debe tener al menos 18 años.';
      }
    }

    if (!telefono || !/^\d{8}$/.test(telefono)) {
      nuevosErrores.telefono = 'El teléfono debe tener exactamente 8 dígitos.';
    }

    if (!direccion || !/^(\S+\s+){2,}\S+\s*$/.test(direccion.trim())) {
      nuevosErrores.direccion = 'La dirección debe contener al menos 3 palabras.';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = async () => {
    if (!validarCampos()) return;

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
      FECHA_REGISTRO: new Date().toISOString(),
      ESTADO: estado,
      ID_ROL_USUARIO: rol,
    };

    await onCreate(nuevoAdmin);
    setTimeout(() => {
      onClose();
    }, 200);
  };

  return (
    <>
      <Modal show onHide={onClose} backdrop="static" keyboard={false}>
        {!isLoading && (
          <Modal.Header closeButton>
            <Modal.Title>Añadir Administrador</Modal.Title>
          </Modal.Header>
        )}

        <Modal.Body>
          {isLoading ? (
            <div className="delete-loading-wrapper">
              <p className="add-modal-message">
                Agregando Administrador...
              </p>
              <Loading />
            </div>
          ) : (
            <Form className='full-form' >
              <div className="row">
                <Form.Group controlId="correo" className="col-md-6">
                  <Form.Label>Correo electrónico *</Form.Label>
                  <Form.Control
                    type="email"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                    placeholder="ejemplo@dominio.com"
                    isInvalid={!!errores.correo}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errores.correo}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group controlId="contrasena" className="col-md-6">
                  <Form.Label>Contraseña *</Form.Label>
                  <Form.Control
                    type="password"
                    value={contrasena}
                    onChange={(e) => setContrasena(e.target.value)}
                    placeholder="••••••••"
                    isInvalid={!!errores.contrasena}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errores.contrasena}
                  </Form.Control.Feedback>
                </Form.Group>
              </div>

              <div className="row mt-3">
                <Form.Group controlId="primerNombre" className="col-md-6">
                  <Form.Label>Primer nombre *</Form.Label>
                  <Form.Control
                    type="text"
                    value={primerNombre}
                    onChange={(e) => setPrimerNombre(e.target.value)}
                    isInvalid={!!errores.primerNombre}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errores.primerNombre}
                  </Form.Control.Feedback>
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

              <div className="row mt-3">
                <Form.Group controlId="primerApellido" className="col-md-6">
                  <Form.Label>Primer apellido *</Form.Label>
                  <Form.Control
                    type="text"
                    value={primerApellido}
                    onChange={(e) => setPrimerApellido(e.target.value)}
                    isInvalid={!!errores.primerApellido}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errores.primerApellido}
                  </Form.Control.Feedback>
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

              <div className="row mt-3">
                <Form.Group controlId="documento" className="col-md-6">
                  <Form.Label>Documento de identidad *</Form.Label>
                  <Form.Control
                    type="text"
                    value={documento}
                    onChange={(e) => setDocumento(e.target.value)}
                    placeholder="123456789"
                    isInvalid={!!errores.documento}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errores.documento}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group controlId="fechaNacimiento" className="col-md-6">
                  <Form.Label>Fecha de nacimiento *</Form.Label>
                  <Form.Control
                    type="date"
                    value={fechaNacimiento}
                    onChange={(e) => setFechaNacimiento(e.target.value)}
                    isInvalid={!!errores.fechaNacimiento}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errores.fechaNacimiento}
                  </Form.Control.Feedback>
                </Form.Group>
              </div>

              <div className="row mt-3">
                <Form.Group controlId="telefono" className="col-md-6">
                  <Form.Label>Teléfono *</Form.Label>
                  <Form.Control
                    type="tel"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    placeholder="88888888"
                    isInvalid={!!errores.telefono}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errores.telefono}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group controlId="direccion" className="col-md-6">
                  <Form.Label>Dirección *</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={direccion}
                    onChange={(e) => setDireccion(e.target.value)}
                    placeholder="Costa Rica Cartago"
                    isInvalid={!!errores.direccion}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errores.direccion}
                  </Form.Control.Feedback>
                </Form.Group>
              </div>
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

export default Add_modal;
