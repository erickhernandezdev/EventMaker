import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, ListGroup } from 'react-bootstrap';
import "./Profile.css";
import DeleteProfile from './DeleteProfile.jsx';
import ChangePassword from './ChangePassword.jsx';
import EditProfile from './EditProfile.jsx';

function Profile() {
  // para saber en que vista estamos
  const [view, setView] = useState('profile');

  // Iniciar el navegador de rutas
  const navigate = useNavigate();

  // Manejar el cerrar sesión 
  const handleLogout = () => {
    // Borrar credenciales
    localStorage.removeItem("authData");
    navigate("/login");
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      {/* Left Panel with options of the actions */}
      <Container fluid>
        <Row>
          <Col md={3} className="sidebar mt-3">
            <ListGroup variant="flush">
              <ListGroup.Item action onClick={() => setView('profile')}>Perfil de Usuario</ListGroup.Item>
              <ListGroup.Item action onClick={() => setView('changePassword')}>Cambiar Contraseña</ListGroup.Item>
              <ListGroup.Item action onClick={() => setView('delete')}>Eliminar Cuenta</ListGroup.Item>
              <ListGroup.Item action onClick={handleLogout}>Cerrar sesión</ListGroup.Item>
            </ListGroup>
          </Col>
          <Col md={9}>
            {/* Vista para editar el perfil de usuario */}
            {view === 'profile' && (
              <EditProfile />
            )}

            {/* Vista para eliminar cuenta.*/}
            {view === 'delete' && (
              <DeleteProfile />
            )}

            {/* Vista para cambiar la contraseña. */}
            {view === 'changePassword' && (
              <ChangePassword />
            )}

          </Col>
        </Row>
      </Container>
    </div >
  );
}

export default Profile;