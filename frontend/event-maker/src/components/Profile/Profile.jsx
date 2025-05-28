import { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import { getProfile } from '../../api/profile.js'
import { formatDate } from '../Utilities/Utilities.jsx'
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, ListGroup } from 'react-bootstrap';
import Loading from "../Loading/Loading.jsx";
import "./Profile.css";
import ProfileInfo from './ProfileInfo.jsx';
import DeleteProfile from './DeleteProfile.jsx';
import ChangePassword from './ChangePassword.jsx';
import EditProfile from './EditProfile.jsx';

function Profile() {
  // Manejo de los estados
  const [profile, setProfile] = useState({
    firstName: '',
    email: '',
    middleName: '',
    lastName1: '',
    lastName2: '',
    documentId: '',
    phone: '',
    birthDate: '',
    address: ''
  });

  // para saber en que vista estamos
  const [view, setView] = useState('info');
  useEffect(() => {
    setErrorMessage('');
  }, [view]);

  // Para mostrar un simbolo de "cargando" mientras el API responde
  const [loading, setLoading] = useState(false);
  // Para mostrar el mensaje de error
  const [errorMessage, setErrorMessage] = useState('');
  // Iniciar el navegador de rutas
  const navigate = useNavigate();

  const [jwt, setJwt] = useState('');

  // Obtener perfil al cargar el componente
  useEffect(() => {
    const fetchProfile = async () => {
      const authDataString = localStorage.getItem("authData");

      if (!authDataString) {
        console.log("No hay datos de autenticación guardados");
        navigate("/login");
        return;
      }

      let authData;
      try {
        authData = JSON.parse(authDataString);
      } catch (err) {
        console.error("Error en los credenciales de autenticación: ", err)
        localStorage.removeItem("authData");
        navigate("/login");
        return;
      }

      if (!authData.jwt) {
        console.error("Token vacío o inválido");
        localStorage.removeItem("authData");
        navigate("/login");
        return;
      }

      // Guardar el jwt en el estado
      setJwt(authData.jwt);

      try {
        setLoading(true);
        const result = await getProfile(authData.jwt);
        console.log(result);

        setProfile({
          firstName: result.profile.firstName || '',
          middleName: result.profile.middleName || '',
          lastName1: result.profile.lastName || '',
          lastName2: result.profile.secondLastName || '',
          email: result.profile.email || '',
          documentId: result.profile.identityDocument || '',
          phone: result.profile.phone || '',
          birthDate: formatDate(result.profile.birthDate) || '',
          address: result.profile.address || ''
        });

        console.log("Perfil cargado:", result);
      } catch (error) {
        console.error("Error al cargar el perfil:", error);
        setErrorMessage("No se pudo cargar el perfil");
      } finally {
        setLoading(false);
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
              <ProfileInfo
                profile={profile}
                errorMessage={errorMessage}
                loading={loading}
              />
            )}
            {/* Vista para editar el perfil de usuario */}
            {view === 'edit' && (
              <EditProfile
              //profile={profile}
              />
            )}

            {/* Vista de cerrar sesión */}
            {view === 'logout' && (
              <Container className=" w-80 p-4 bg-light rounded shadow-sm mt-3 mb-5">
                <div className='div-panel'>
                  <p className="text-muted text-justify text-reduced">
                    Presione el siguiente botón para cerrar la sesión.
                  </p>
                  <Button
                    variant="secondary"
                    className="w-100"
                    onClick={() => {
                      localStorage.removeItem("authData");
                      navigate("/login");
                    }}
                  >
                    Cerrar Sesión
                  </Button>
                </div>
              </Container>
            )}

            {/* Vista para eliminar cuenta.*/}
            {view === 'delete' && (
              <DeleteProfile
                setProfile={setProfile}
                jwt={jwt}
              />
            )}

            {/* Vista para cambiar la contraseña. */}
            {view === 'changePassword' && (
              <ChangePassword
                jwt={jwt}
              />
            )}

          </Col>
        </Row>
      </Container>
    </div >
  );
}

export default Profile;