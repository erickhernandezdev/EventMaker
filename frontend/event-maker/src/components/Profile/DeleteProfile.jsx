import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Form, Button, Container } from 'react-bootstrap';
import { deactivateProfile } from '../../api/profile.js';
import Loading from '../Loading/Loading.jsx'
import { useNavigate } from 'react-router-dom';
import ToastMessage from '../ToastMessage/ToastMessage.jsx';

import './Profile.css';


function DeleteProfile() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitted },
    reset
  } = useForm();
  // Para mostrar un simbolo de "cargando" mientras el API responde
  const [loading, setLoading] = useState(false);
  // Para la alerta "toast"
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');
  const [redirectMessage, setRedirectMessage] = useState('');
  // Iniciar el navegador
  const navigate = useNavigate();

  const handleDelete = async (data) => {
    setLoading(true);

    try {
      await deactivateProfile(data.deletePassword);
      setToastMessage('!Cuenta eliminada correctamente!');
      setToastType('success')
      setRedirectMessage("Redirigiendo...");
      localStorage.removeItem("authData");
      reset()
      // Redireccionar el usuario a la página de iniciar sesión después de 5s
      setTimeout(() => {
        navigate("/login");
      }, 5000);
    } catch (error) {
      setToastType('error')
      console.error("Error al eliminar la cuenta:", error);
      if (error.response && error.response.status === 401) {
        setToastMessage("Contraseña incorrecta");
      } else {
        setToastMessage("No se pudo eliminar la cuenta");
      }
    } finally {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setLoading(false);
      setShowToast(true);
    }
  };

  return (
    <Container className="w-80 p-4 bg-light rounded shadow-sm mt-3 mb-5">
      <Form onSubmit={handleSubmit(handleDelete)} className="transparent-box">
        {/* Titulo */}
        <Form.Label className="fw-bold fs-3">
          Eliminar Cuenta
        </Form.Label>
        <Form.Text className="text-muted m-0">
          <p className="text-danger text-justify mt-3 mb-3">
            Esta acción es permanente. Por favor, confirma tu contraseña para eliminar tu cuenta.
          </p>
        </Form.Text>
        <Form.Group className="mb-3 mt-3" controlId="formDeletePassword">
          <Form.Control
            type="password"
            placeholder="Ingresa tu contraseña"
            isInvalid={isSubmitted && !!errors.deletePassword}
            {...register('deletePassword', {
              required: 'Este campo es obligatorio.'
            })}
            disabled={loading}
          />
          <Form.Control.Feedback type="invalid">
            {errors.deletePassword?.message}
          </Form.Control.Feedback>
        </Form.Group>
        <Button variant="danger" type="submit" disabled={loading} className="w-100">
          {loading ? 'Eliminando...' : 'Eliminar cuenta'}
        </Button>
        {/* "Spinner" */}
        {loading && <Loading />}
      </Form>
      {/* Mensaje de tipo Toast */}
      <ToastMessage
        show={showToast}
        onClose={() => setShowToast(false)}
        type={toastType}
        body={toastMessage}
        delay={5000}
        redirectMessage={redirectMessage}
      />
    </Container>
  );

}

export default DeleteProfile;