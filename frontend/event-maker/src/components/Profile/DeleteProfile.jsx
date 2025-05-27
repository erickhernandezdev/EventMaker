import { useState } from 'react';
import { Form, Button, Container } from 'react-bootstrap';
import { deactivateProfile } from '../../api/profile.js';
import Loading from '../Loading/Loading.jsx'
import { useNavigate } from 'react-router-dom';

function DeleteProfile({ profile, setProfile, jwt }) {
  // para eliminar la cuenta
  const [deletePassword, setDeletePassword] = useState('');
  // Para mostrar un simbolo de "cargando" mientras el API responde
  const [loading, setLoading] = useState(false);
  // Para mostrar el mensaje de error
  const [errorMessage, setErrorMessage] = useState('');
  // Iniciar el navegador de rutas
  const navigate = useNavigate();

  const handleDelete = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setLoading(true);

    try {
      await deactivateProfile(jwt, deletePassword);
      alert("Cuenta eliminada exitosamente.");
      localStorage.removeItem("authData");
      setProfile(null); // Limpiar perfil en contexto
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
  };

  return (
    <Container className="w-80 p-4 bg-light rounded shadow-sm mt-3 mb-5">
      <p className="text-danger">
        Esta acción es permanente. Por favor, confirma tu contraseña para eliminar tu cuenta.
      </p>
      <Form onSubmit={handleDelete} style={{ border: 'none', boxShadow: 'none', background: 'transparent', width: '100%', padding: 0 }}>
        <Form.Group className="mb-3" controlId="formDeletePassword">
          <Form.Control
            type="password"
            placeholder="Ingresa tu contraseña"
            required
            value={deletePassword}
            onChange={(e) => setDeletePassword(e.target.value)}
            disabled={loading}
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
      {loading && <Loading />}
    </Container>
  );

}

export default DeleteProfile;