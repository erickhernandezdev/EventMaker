import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Form, Button, Container } from 'react-bootstrap';
import { changePassword } from '../../api/profile.js';
import { FaEdit } from 'react-icons/fa';
import FormField from '../FormField/FormField.jsx';
import Loading from '../Loading/Loading.jsx';
import './Profile.css';

function EditProfile({ jwt }) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset
  } = useForm({
    // validar los campos del formulario cada vez que hay cambios
    mode: "onChange",
    reValidateMode: "onChange"
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  // Para llevar el control de que hay una alerta activa
  const [hasAlert, setHasAlert] = useState(false);
  // Para llevar el control de que hay una alerta activa
  const [isEditMode, setIsEditMode] = useState(false);

  // Se usa para borrar las alertas de bootstrap 5 cuando hay cambios en los formularios. 
  useEffect(() => {
    const subscription = watch(() => {
      if (hasAlert) {
        setErrorMessage('');
        setSuccessMessage('');
        setHasAlert(false);
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, hasAlert]);

  // Se ejecuta cuando se hace click en el icono de editar
  const handleEditClick = () => {
    setIsEditMode(true);
    console.log("Se hizo clic en el ícono de editar");
  };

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

  return (
    <Container className="w-80 p-4 bg-light rounded shadow-sm mt-3 mb-5">
      <Form onSubmit={handleSubmit(onSubmit)} noValidate className='transparent-box'>
        <div className="d-flex align-items-center justify-content-between mb-3">
          {/* Titulo */}
          <Form.Label className="fw-bold fs-3 mb-0">
            {isEditMode ? "Editar perfil" : "Mi perfil"}
          </Form.Label>
          {/* Icono editar perfil */}
          <FaEdit
            className="text-primary" size={20} role="button" title="Editar"
            onClick={handleEditClick}
            hidden={isEditMode}
            style={{ cursor: 'pointer' }}
          />
        </div>

        {/* Primer nombre */}
        <FormField
          register={register}
          errors={errors}
          loading={loading}
          name="firstName"
          label="Nombre"
          placeholder="Ingresa tu primer nombre"
          required={true}
          pattern={{
            value: /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]{1,}$/,
            message: "Debe tener al menos 2 caracteres y comenzar con mayúscula."
          }}
          disabled={!isEditMode}
          isEditMode={isEditMode}
        />

        {/* Segundo nombre */}
        <FormField
          register={register}
          errors={errors}
          loading={loading}
          name="middleName"
          label="Segundo nombre"
          placeholder="Ingresa tu segundo nombre"
          pattern={{
            value: /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]{1,}$/,
            message: "Debe tener al menos 2 caracteres y comenzar con mayúscula."
          }}
          disabled={!isEditMode}
          isEditMode={isEditMode}
        />

        {/* Primer apellido */}
        <FormField
          register={register}
          errors={errors}
          loading={loading}
          name="lastName1"
          label="Primer apellido"
          placeholder="Ingresa tu primer apellido"
          required={true}
          pattern={{
            value: /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]{1,}$/,
            message: "Debe tener al menos 2 caracteres y comenzar con mayúscula."
          }}
          disabled={!isEditMode}
          isEditMode={isEditMode}
        />

        {/* Segundo apellido */}
        <FormField
          register={register}
          errors={errors}
          loading={loading}
          name="lastName2"
          label="Segundo apellido"
          placeholder="Ingresa tu segundo apellido"
          pattern={{
            value: /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]{1,}$/,
            message: "Debe tener al menos 2 caracteres y comenzar con mayúscula."
          }}
          disabled={!isEditMode}
          isEditMode={isEditMode}
        />

        {/* Correo electrónico */}
        <FormField
          register={register}
          errors={errors}
          loading={loading}
          name="email"
          label="Correo electrónico registrado"
          disabled={true}
        />

        {/* Documento de identidad */}
        <FormField
          register={register}
          errors={errors}
          loading={loading}
          name="documentId"
          label="Documento de identidad"
          placeholder="Ejemplo: 123456789"
          required={true}
          pattern={{
            value: /^\d{9}$/,
            message: "Debe tener 9 dígitos."
          }}
          disabled={!isEditMode}
          isEditMode={isEditMode}
        />

        {/* Número de teléfono */}
        <FormField
          register={register}
          errors={errors}
          loading={loading}
          name="phone"
          label="Número de teléfono"
          placeholder="Ejemplo: 12345678"
          required={true}
          pattern={{
            value: /^\d{8}$/,
            message: "Debe tener 8 dígitos."
          }}
          disabled={!isEditMode}
          isEditMode={isEditMode}
        />

        {/* Fecha de nacimiento */}
        <FormField
          register={register}
          errors={errors}
          loading={loading}
          name="birthDate"
          label="Fecha de nacimiento"
          type="date"
          required={true}
          inputMode="numeric"
          disabled={!isEditMode}
          isEditMode={isEditMode}
          minAge={18}
        />

        {/* Dirección de residencia */}
        <FormField
          register={register}
          errors={errors}
          loading={loading}
          name="address"
          label="Dirección de residencia"
          placeholder="Ingresa tu dirección"
          as="textarea"
          rows={3}
          required={true}
          pattern={{
            value: /^(\S+\s+){2,}\S+\s*$/,
            message: "Debe contener al menos 3 palabras."
          }}
          disabled={!isEditMode}
          isEditMode={isEditMode}
        />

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
        <Loading visible={loading} />
      </Form>
    </Container >
  );
}

export default EditProfile;