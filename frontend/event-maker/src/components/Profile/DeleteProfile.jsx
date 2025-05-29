import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Form, Button, Container } from 'react-bootstrap';
import { deactivateProfile } from '../../api/profile.js';
import Loading from '../Loading/Loading.jsx'
import { useNavigate } from 'react-router-dom';

import './Profile.css';


function DeleteProfile({ setProfile, jwt }) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitted },
  } = useForm();
  // Para mostrar un simbolo de "cargando" mientras el API responde
  const [loading, setLoading] = useState(false);
  // Para mostrar el mensaje de error
  const [errorMessage, setErrorMessage] = useState('');
  // Iniciar el navegador de rutas
  const navigate = useNavigate();
  // Para llevar el control de que hay una alerta activa
  const [hasAlert, setHasAlert] = useState(false);


  // Se usa para borrar las alertas de bootstrap 5 cuando hay cambios en los formularios. 
  useEffect(() => {
    const subscription = watch(() => {
      if (hasAlert) {
        setErrorMessage('');
        setHasAlert(false)
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, hasAlert]);

  const handleDelete = async (data) => {
    setErrorMessage('');
    setLoading(true);

    try {
      await deactivateProfile(jwt, data.deletePassword);
      alert("Cuenta eliminada exitosamente");
      localStorage.removeItem("authData");
      setProfile(null); // Limpiar perfil en contexto
      navigate("/login");
    } catch (error) {
      console.error("Error al eliminar la cuenta:", error);
      if (error.response && error.response.status === 401) {
        setErrorMessage("Contraseña incorrecta");
      } else {
        setErrorMessage("No se pudo eliminar la cuenta");
      }
      setHasAlert(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="w-80 p-4 bg-light rounded shadow-sm mt-3 mb-5">
      <Form onSubmit={handleSubmit(handleDelete)} className="transparent-box">
        {/* Titulo */}
        <Form.Label className="fw-bold fs-3">
          Eliminar cuenta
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
        {/* Mensajes de error */}
        {errorMessage && (
          <div className="alert alert-danger text-center pt-2 pb-2 mt-3" role="alert">
            {errorMessage}
          </div>
        )}
        {/* "Spinner" */}
        {loading && <Loading />}
      </Form>
    </Container>
  );

}

export default DeleteProfile;