import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Form, Button, Container } from 'react-bootstrap';
import { changePassword } from '../../api/profile.js';
import Loading from '../Loading/Loading.jsx';


import './Profile.css';

function EditProfile({ jwt }) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitted },
    reset
  } = useForm();

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  // Para llevar el control de que hay una alerta activa
  const [hasAlert, setHasAlert] = useState(false);

  // Se usa para borrar las alertas de bootstrap 5 cuando hay cambios en los formularios. 
  useEffect(() => {
    const subscription = watch(() => {
      if (hasAlert) {
        setErrorMessage('');
        setSuccessMessage('');
        setHasAlert(false)
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, hasAlert]);

  // Se ejecuta cuando se envía el formulario 
  const onSubmit = async (data) => {
    setErrorMessage('');
    setSuccessMessage('');
    setLoading(true);

    try {
      await changePassword(jwt, data.currentPassword, data.newPassword);
      setSuccessMessage('¡Contraseña actualizada!');
      setHasAlert(true);
      reset();
    } catch (error) {
      console.error('Error al actualizar la contraseña:', error);
      if (error.response) {
        if (error.response.status === 400) {
          setErrorMessage('Nueva contraseña no válida');
        } else if (error.response.status === 401) {
          setErrorMessage('Contraseña actual incorrecta');
        } else {
          setErrorMessage('No se pudo actualizar la contraseña');
        }
      }
      setHasAlert(true);
    } finally {
      setLoading(false);
    }
  };
  //  `` , ``, ``, ``,
  // `phone` y ``
  return (
    <Container className="w-80 p-4 bg-light rounded shadow-sm mt-3 mb-5">
      <Form onSubmit={handleSubmit(onSubmit)} noValidate className='transparent-box'>
        {/* Primer nombre */}
        <Form.Group className="mb-3 mt-3" controlId="formCurrentPassword">
          <Form.Label>Nombre *</Form.Label>
          <Form.Control
            type="text"
            placeholder="Ingresa tu primer nombre"
            isInvalid={isSubmitted && !!errors.firstName}
            {...register('firstName', {
              required: 'Este campo es obligatorio.',
              pattern: {
                value: /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]{1,}$/,
                message: "El primer nombre debe tener al menos 2 caracteres y comenzar con mayúscula."
              }
            })}
            disabled={loading}
          />
          <Form.Control.Feedback type="invalid">
            {errors.firstName?.message}
          </Form.Control.Feedback>
        </Form.Group>

        {/* Segundo nombre */}
        <Form.Group className="mb-3 mt-3" controlId="formCurrentPassword">
          <Form.Label>Segundo nombre </Form.Label>
          <Form.Control
            type="text"
            placeholder="Ingresa tu segundo nombre"
            isInvalid={isSubmitted && !!errors.middleName}
            {...register('middleName', {
              pattern: {
                value: /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]{1,}$/,
                message: "El segundo nombre debe tener al menos 2 caracteres y comenzar con mayúscula."
              }
            })}
            disabled={loading}
          />
          <Form.Control.Feedback type="invalid">
            {errors.middleName?.message}
          </Form.Control.Feedback>
        </Form.Group>

        {/* Primer apellido */}
        <Form.Group className="mb-3 mt-3" controlId="formCurrentPassword">
          <Form.Label>Primer apellido * </Form.Label>
          <Form.Control
            type="text"
            placeholder="Ingresa tu primer apellido"
            isInvalid={isSubmitted && !!errors.lastName1}
            {...register('lastName1', {
              required: 'Este campo es obligatorio.',
              pattern: {
                value: /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]{1,}$/,
                message: "El primer apellido debe tener al menos 2 caracteres y comenzar con mayúscula."
              }
            })}
            disabled={loading}
          />
          <Form.Control.Feedback type="invalid">
            {errors.lastName1?.message}
          </Form.Control.Feedback>
        </Form.Group>

        {/* Segundo apellido */}
        <Form.Group className="mb-3 mt-3" controlId="formCurrentPassword">
          <Form.Label>Segundo apellido </Form.Label>
          <Form.Control
            type="text"
            placeholder="Ingresa tu segundo apellido"
            isInvalid={isSubmitted && !!errors.lastName2}
            {...register('lastName2', {
              pattern: {
                value: /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]{1,}$/,
                message: "El segundo apellido debe tener al menos 2 caracteres y comenzar con mayúscula."
              }
            })}
            disabled={loading}
          />
          <Form.Control.Feedback type="invalid">
            {errors.lastName2?.message}
          </Form.Control.Feedback>
        </Form.Group>

        {/* Documento de identidad */}
        <Form.Group className="mb-3 mt-3" controlId="formCurrentPassword">
          <Form.Label>Documento de identidad * </Form.Label>
          <Form.Control
            type="text"
            placeholder="Ejemplo: 123456789"
            isInvalid={isSubmitted && !!errors.documentId}
            {...register('documentId', {
              required: 'Este campo es obligatorio.',
              pattern: {
                value: /^\d{9}$/,
                message: "El documento de identidad debe tener 9 dígitos."
              }
            })}
            disabled={loading}
          />
          <Form.Control.Feedback type="invalid">
            {errors.documentId?.message}
          </Form.Control.Feedback>
        </Form.Group>

        {/* Fecha de nacimiento */}
        <Form.Group className="mb-3 mt-3" controlId="formBirthDate">
          <Form.Label>Fecha de nacimiento *</Form.Label>
          <Form.Control
            type="date"
            isInvalid={isSubmitted && !!errors.birthDate}
            {...register('birthDate', {
              required: 'Este campo debe contener una fecha válida.',
            })}
            disabled={loading}
            inputMode="numeric"
          />
          <Form.Control.Feedback type="invalid">
            {errors.birthDate?.message}
          </Form.Control.Feedback>
        </Form.Group>

        {/* Dirección de residencia */}
        <Form.Group className="mb-3 mt-3" controlId="formCurrentPassword">
          <Form.Label>Dirección de residencia * </Form.Label>
          <Form.Control
            type="text"
            placeholder="Ingresa tu dirección"
            isInvalid={isSubmitted && !!errors.address}
            {...register('address', {
              pattern: {
                value: /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]{1,}$/,
                message: "La dirección debe estar formada por al menos 3 palabras."
              }
            })}
            disabled={loading}
          />
          <Form.Control.Feedback type="invalid">
            {errors.address?.message}
          </Form.Control.Feedback>
        </Form.Group>

        <Button variant="primary" type="submit" disabled={loading}>
          {loading ? 'Actualizando...' : 'Actualizar perfil'}
        </Button>

        {/* Mensajes de error */}
        {errorMessage && (
          <div className="alert alert-danger text-center pt-2 pb-2 mt-3" role="alert">
            {errorMessage}
          </div>
        )}
        {/* Mensajes de éxito */}
        {successMessage && (
          <div className="alert alert-success text-center pt-2 pb-2 mt-3" role="alert">
            {successMessage}
          </div>
        )}
        {/* "Spinner" */}
        {loading && <Loading />}
      </Form>
    </Container >
  );
}

export default EditProfile;