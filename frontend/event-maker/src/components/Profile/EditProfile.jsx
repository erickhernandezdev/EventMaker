import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Form, Button, Container, Toast, ToastContainer } from 'react-bootstrap';
import { getProfile, updateUserInf } from '../../api/profile.js';
import { FaEdit } from 'react-icons/fa';
import { formatDateFromStr, formatDateAPI } from '../Utilities/Utilities.jsx'
import FormField from '../FormField/FormField.jsx';
import Loading from '../Loading/Loading.jsx';
import './Profile.css';

function EditProfile() {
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
  const [loading, setLoading] = useState(false);

  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  // Para llevar el control de que hay una alerta activa
  const [hasAlert, setHasAlert] = useState(false);
  // Para llevar el control de que se está en modo edición
  const [isEditMode, setIsEditMode] = useState(false);
  // Para la alerta "toast"
  const [showToast, setShowToast] = useState(false);

  // Obtener perfil al cargar el componente
  useEffect(() => {
    const requestProfile = async () => {
      try {
        setLoading(true);
        // realizar el llamado al API
        const result = await getProfile();
        console.log(result);

        const profileFromAPI = {
          firstName: result.profile.firstName || '',
          email: result.profile.email || '',
          middleName: result.profile.middleName || '',
          lastName1: result.profile.lastName || '',
          lastName2: result.profile.secondLastName || '',
          documentId: result.profile.identityDocument || '',
          phone: result.profile.phone || '',
          birthDate: formatDateFromStr(result.profile.birthDate) || '',
          address: result.profile.address || ''
        };
        console.log(profileFromAPI.birthDate)
        setProfile(profileFromAPI);
        reset(profileFromAPI);

        console.log("Perfil cargado:", result);
      } catch (error) {
        console.error("Error al cargar el perfil:", error);
        setErrorMessage("No se pudo cargar el perfil");
      } finally {
        setLoading(false);
      }
    };

    requestProfile();
  }, [reset]);

  //TODO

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
  };

  // Se ejecuta cuando se envía el formulario 
  const onSubmit = async (data) => {
    setErrorMessage('');
    setSuccessMessage('');
    setLoading(true);

    try {
      // Formatear la fecha antes de enviar
      const dataToSend = {
        ...data,
        birthDate: formatDateAPI(data.birthDate)
      };
      // Enviar al backend
      await updateUserInf(dataToSend);
      setSuccessMessage('¡Perfil actualizado con éxito!');
      setHasAlert(true);
      setIsEditMode(false);
      setProfile(data);
      reset(data); // actualiza los valores del formulario con lo enviado
      // Mostramos el toast
      setShowToast(true); // TODO: 
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error('Error al actualizar el perfil:', error);
      if (error.response?.status === 400) {
        setErrorMessage('Datos con formato inválido.');
      } else {
        setErrorMessage('No se pudo actualizar el perfil.');
      }
      setHasAlert(true);
    } finally {
      setLoading(false);
    }
  };

  // Se ejecuta cuando se cancela la modificación
  const handleCancelClick = async () => {
    setHasAlert(false);
    setIsEditMode(false);
    setErrorMessage('');
    setSuccessMessage('');
    // restablecer los datos en el formulario 
    reset(profile);
  };

  return (
    <Container className="w-80 p-4 bg-light rounded shadow-sm mt-3 mb-5">
      <Form onSubmit={handleSubmit(onSubmit)} noValidate className='transparent-box'>
        <div className="d-flex align-items-center justify-content-between mb-3">
          {/* Titulo */}
          <Form.Label className="fw-bold fs-3 mb-0">
            {isEditMode ? "Actualizar Perfil" : "Perfil de Usuario"}
          </Form.Label>
          {/* Icono editar perfil */}
          <FaEdit
            className size={24} role="button" title="Editar"
            onClick={handleEditClick}
            hidden={isEditMode || loading}
            style={{ cursor: 'pointer', color: '#15616D' }}
          />
        </div>
        {/* "Spinner" */}
        <Loading visible={loading && !isEditMode} />
        <div hidden={loading && !isEditMode}>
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

          <div className="d-flex flex-column flex-sm-row justify-content-between gap-3 gap-sm-5">
            <Button variant="primary" type="submit" disabled={loading} hidden={!isEditMode} className="w-100 ">
              {loading ? "Actualizando..." : "Actualizar perfil"}
            </Button>
            <Button variant="secondary" type="button" disabled={loading} hidden={!isEditMode} className="w-100"
              onClick={handleCancelClick}>
              Cancelar
            </Button>
          </div>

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
        </div>
        {/* "Spinner Inferior" */}
        <Loading visible={loading && isEditMode} />
      </Form>

      {/* Toast Container (alerta temporal) //TODO: ¿mover a un componente? */}
      {/*<ToastContainer className="top-0 start-10 p-3" style={{ zIndex: 10 }}>*/}
      <ToastContainer position="top-end" className="p-3" style={{ zIndex: 10 }}>
        <Toast
          show={showToast}
          onClose={() => setShowToast(false)}
          autohide
          delay={3000}
          bg="success"
        >
          <Toast.Header closeButton={true}>
            <strong className="me-auto">Proceso exitoso</strong>
          </Toast.Header>
          <Toast.Body className="text-white">
            ¡Perfil actualizado correctamente!
          </Toast.Body>
        </Toast>
      </ToastContainer>
    </Container >
  );
}

export default EditProfile;