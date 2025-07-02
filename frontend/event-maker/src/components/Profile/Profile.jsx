import { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, ListGroup } from 'react-bootstrap';
import "./Profile.css";
import DeleteProfile from './DeleteProfile.jsx';
import ChangePassword from './ChangePassword.jsx';
import EditProfile from './EditProfile.jsx';
import ReservationHistory from '../ReservationHistory/ReservationHistory.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

function Profile() {
  // Obtenemos el rol del usuario
  const userRole = JSON.parse(localStorage.getItem("authData") || "{}").role;

  const { logout } = useAuth();

  // para saber en que vista estamos
  const [view, setView] = useState('profile');

  // Iniciar el navegador de rutas
  const navigate = useNavigate();

  // verificar que el usuario tenga la sesión iniciada, en caso contrario 
  // redirigir al login. 
  useEffect(() => {
    if (!userRole) {
      navigate("/");
    }
  }, [navigate, userRole]);

  // Si no hay userRole (sesión no iniciado), no renderizar el resto del componente
  if (!userRole) {
    return null;
  }

  // Manejar el cerrar sesión 
  const handleLogout = () => {
    // Borrar credenciales
    logout();
    navigate("/");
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

              {/*Solo mostrar la opción de eliminar cuenta e historial reservaciones cuando el usuario es un cliente*/}
              {userRole === 'C' && (
                <>
                  <ListGroup.Item action onClick={() => setView('reservationHistory')}>Historial Reservaciones</ListGroup.Item>
                  <ListGroup.Item action onClick={() => setView('delete')}>Eliminar Cuenta</ListGroup.Item>
                </>
              )}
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
            {/* Vista para ver el historial de reservaciones del usuario */}
            {view === 'reservationHistory' && (
              <ReservationHistory />
            )}

          </Col>
        </Row>
      </Container>
    </div >
  );
}

export default Profile;