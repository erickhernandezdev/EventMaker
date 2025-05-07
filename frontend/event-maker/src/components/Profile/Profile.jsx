import { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { getProfile, deactivateProfile } from '../../api/profile.js'
import { formatDate } from '../Utilities/Utilities.jsx'
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, ListGroup } from 'react-bootstrap';
import Loading from "../Loading/Loading.jsx";
import "./Profile.css";

function Profile() {
  // Manejo de los estados
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [middleName, setMiddleName] = useState('');
  const [lastName1, setLastName1] = useState('');
  const [lastName2, setLastName2] = useState('');
  const [documentId, setDocumentId] = useState('');
  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [address, setAddress] = useState('');
  // para saber en que vista estamos
  const [view, setView] = useState('info');
  useEffect(() => {
    setErrorMessage('');
  }, [view]);
  // para eliminar la cuenta
  const [deletePassword, setDeletePassword] = useState('');


  // Para mostrar un simbolo de "cargando" mientras el API responde
  const [loading, setLoading] = useState(false);
  // Para mostrar el mensaje de error
  const [errorMessage, setErrorMessage] = useState('');
  // Iniciar el navegador de rutas
  const navigate = useNavigate();

  // Obtener perfil al cargar el componente
  useEffect(() => {
    const fetchProfile = async () => {
      const authDataString = localStorage.getItem("authData");
      if (authDataString) {
        const authData = JSON.parse(authDataString);
        try {
          setLoading(true);
          const result = await getProfile(authData.jwt);
          console.log(result)

          // Llenar los estados con la data recibida
          setFirstName(result.profile.firstName || '');
          setMiddleName(result.profile.middleName || '');
          setLastName1(result.profile.lastName || '');
          setLastName2(result.profile.secondLastName || '');
          setEmail(result.profile.email || '');
          setDocumentId(result.profile.identityDocument || '');
          setPhone(result.profile.phone || '');

          const varBirth = formatDate(result.profile.birthDate);

          setBirthDate(varBirth || '');
          setAddress(result.profile.address || '');

          console.log("Perfil cargado:", result);
          console.log(result.firstName);
        } catch (error) {
          console.error("Error al cargar el perfil:", error);
          setErrorMessage("No se pudo cargar el perfil.");
        } finally {
          setLoading(false);
        }
      } else {
        console.log("No hay datos de autenticación guardados.");
        navigate("/login"); // Opcional: redirigir si no hay sesión
      }
    };

    fetchProfile();
  }, [navigate]);

  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      {/* Left Panel with options of the actions */}
      <Container fluid>
        <Row>
          <Col md={3} className="sidebar mt-3">
            <ListGroup variant="flush">
              <ListGroup.Item action onClick={() => setView('info')}>Información General</ListGroup.Item>
              <ListGroup.Item action onClick={() => setView('edit')}>Editar Perfil</ListGroup.Item>
              <ListGroup.Item action onClick={() => setView('changePassword')}>Cambiar Contraseña</ListGroup.Item>
              <ListGroup.Item action onClick={() => setView('delete')}>Eliminar cuenta</ListGroup.Item>
              <ListGroup.Item action onClick={() => setView('logout')}>Cerrar sesión</ListGroup.Item>
            </ListGroup>
          </Col>
          <Col md={9}>
            {/* Vista del perfil de usuario */}
            {view === 'info' && (
              <Container className="w-80 ps-4 bg-light rounded shadow-sm mb-5">
                <Form
                  style={{
                    border: 'none',
                    boxShadow: 'none',
                    background: 'transparent',
                    width: '100%'
                  }}
                >
                  <Form.Label className="fw-bold fs-3">Mi Cuenta</Form.Label>

                  <Form.Group className="mb-3" controlId="formBasicName1">
                    <Form.Label>Nombre</Form.Label>
                    <Form.Control
                      required
                      type="text"
                      value={firstName}
                      onChange={(e) => {
                        setFirstName(e.target.value);
                        setErrorMessage('');
                      }}
                      disabled={true}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formBasicName2">
                    <Form.Label>Segundo nombre</Form.Label>
                    <Form.Control
                      type="text"
                      value={middleName}
                      onChange={(e) => {
                        setMiddleName(e.target.value);
                        setErrorMessage('');
                      }}
                      disabled={true}
                    />
                  </Form.Group>

                  <Form.Group controlId="formLastName1">
                    <Form.Label>Primer Apellido</Form.Label>
                    <Form.Control
                      required
                      type="text"
                      value={lastName1}
                      onChange={(e) => {
                        setLastName1(e.target.value);
                        setErrorMessage('');
                      }}
                      disabled={true}
                    />
                  </Form.Group>

                  <Form.Group controlId="formLastName2">
                    <Form.Label>Segundo Apellido</Form.Label>
                    <Form.Control
                      type="text"
                      value={lastName2}
                      onChange={(e) => {
                        setLastName2(e.target.value);
                        setErrorMessage('');
                      }}
                      disabled={true}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formEmail">
                    <Form.Label>Correo electrónico registrado</Form.Label>
                    <Form.Control
                      required
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setErrorMessage('');
                      }}
                      disabled={true}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formId">
                    <Form.Label>Documento de identidad</Form.Label>
                    <Form.Control
                      required
                      type="text"
                      pattern="[\d]{9}"
                      value={documentId}
                      onChange={(e) => {
                        setDocumentId(e.target.value);
                        setErrorMessage('');
                      }}
                      disabled={true}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formTel">
                    <Form.Label>Número telefónico</Form.Label>
                    <Form.Control
                      required
                      type="tel"
                      pattern="[\d]{8}"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        setErrorMessage('');
                      }}
                      disabled={true}
                    />

                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formBirth">
                    <Form.Label>Fecha de nacimiento</Form.Label>
                    <Form.Control
                      required
                      type="text"
                      pattern="\d{2}-\d{2}-\d{4}"
                      value={birthDate}
                      onChange={(e) => {
                        setBirthDate(e.target.value);
                        setErrorMessage('');
                      }}
                      disabled={true}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formBasicName">
                    <Form.Label>Dirección de residencia</Form.Label>
                    <Form.Control
                      required
                      type="text"
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value)
                        setErrorMessage('');
                      }}
                      disabled={true}
                    />
                  </Form.Group>

                  {loading && <Loading />}

                  {errorMessage && (
                    <div className="alert alert-danger text-center p-2 mb-3 mt-3" role="alert">
                      {errorMessage}
                    </div>
                  )}

                </Form>
              </Container>
            )}

            {/* Vista de cerrar sesión */}
            {view === 'logout' && (
              <Container className=" w-80 p-4 bg-light rounded shadow-sm mt-3 mb-5">
                <p>¿Deseas cerrar sesión?</p>
                <Button
                  variant="secondary"
                  onClick={() => {
                    localStorage.removeItem("authData");
                    navigate("/login");
                  }}
                >
                  Aceptar
                </Button>
              </Container>
            )}

            {/* Vista para eliminar cuenta.
            TODO: refactorizar todo esto en componentes. */}
            {view === 'delete' && (
              <Container className="w-80 p-4 bg-light rounded shadow-sm mt-3 mb-5">
                <p className="text-danger">
                  Esta acción es permanente. Por favor, confirma tu contraseña para eliminar tu cuenta.
                </p>
                <Form
                  style={{
                    border: 'none',
                    boxShadow: 'none',
                    background: 'transparent',
                    width: '100%',
                    padding: 0
                  }}
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setErrorMessage('');
                    setLoading(true);
                    const authDataString = localStorage.getItem("authData");
                    if (!authDataString) {
                      setErrorMessage("No estás autenticado.");
                      setLoading(false);
                      return;
                    }

                    const { jwt } = JSON.parse(authDataString);

                    try {
                      await deactivateProfile(jwt, deletePassword);
                      alert("Cuenta eliminada exitosamente.");
                      localStorage.removeItem("authData");
                      navigate("/login");
                    } catch (error) {
                      console.error("Error al eliminar la cuenta:", error);
                      if (error.response && error.response.status === 401) {
                        setErrorMessage("Contraseña incorrecta.");
                      } else {
                        setErrorMessage("No se pudo eliminar la cuenta.");
                      }
                    } finally {
                      setLoading(false);
                    }
                  }}
                >
                  <Form.Group className="mb-3" controlId="formDeletePassword">
                    <Form.Control
                      type="password"
                      placeholder="Ingresa tu contraseña"
                      required
                      value={deletePassword}
                      onChange={(e) => setDeletePassword(e.target.value)}
                    />
                  </Form.Group>
                  <Button variant="danger" type="submit" disabled={loading}>
                    {loading ? 'Eliminando...' : 'Eliminar cuenta'}
                  </Button>
                </Form>

                {errorMessage && (
                  <div className="alert alert-danger pt-2 pb-2 mt-3 w-25" role="alert">
                    {errorMessage}
                  </div>
                )}
              </Container>
            )}
          </Col>
        </Row>
      </Container>
    </div >
  );
}


export default Profile;
