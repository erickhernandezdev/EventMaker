import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Form, Button, Container, Toast, ToastContainer } from 'react-bootstrap';
import { getProfile, updateUserInf } from '../../api/profile.js';
import { FaEdit } from 'react-icons/fa';
import { formatDateFromStr, formatDateAPI } from '../Utilities/Utilities.jsx'
import ToastMessage from '../ToastMessage/ToastMessage.jsx';
import FormField from '../FormField/FormField.jsx';
import Loading from '../Loading/Loading.jsx';
import './Profile.css';
import './EditProfile.css'

function EditProfile() {
  const {
    register,
    handleSubmit,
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
  // Para llevar el control de que se está en modo edición
  const [isEditMode, setIsEditMode] = useState(false);
  // Para la alerta "toast"
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');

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
        setToastMessage("No se pudo cargar el perfil.");
        setToastType('error');
        setShowToast(true);
      } finally {
        setLoading(false);
      }
    };

    requestProfile();
  }, [reset]);

  // Se ejecuta cuando se hace click en el icono de editar
  const handleEditClick = () => {
    setIsEditMode(true);
  };

  // Se ejecuta cuando se envía el formulario 
  const onSubmit = async (data) => {
    setLoading(true);

    try {
      // Formatear la fecha antes de enviar
      const dataToSend = {
        ...data,
        birthDate: formatDateAPI(data.birthDate)
      };
      // Enviar al backend
      await updateUserInf(dataToSend);
      setToastMessage('¡Perfil actualizado con éxito!');
      setToastType('success');
      setIsEditMode(false);
      setProfile(data);
      reset(data); // actualiza los valores del formulario con lo enviado
    } catch (error) {
      console.error('Error al actualizar el perfil:', error);
      setToastType('error');
      if (error.response?.status === 400) {
        setToastMessage('Datos con formato inválido.');
      } else {
        setToastMessage('No se pudo actualizar el perfil.');
      }
    } finally {
      setLoading(false);
      // Mostramos el toast
      setShowToast(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Se ejecuta cuando se cancela la modificación
  const handleCancelClick = async () => {
    setIsEditMode(false);
    // restablecer los datos en el formulario 
    reset(profile);
  };

  return (
    <Container className="p-4 bg-light rounded shadow-sm mt-3 mb-5">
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

          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-3 gap-sm-5">
            <Button
              variant="primary btn-ed-primary"
              type="submit"
              disabled={loading}
              hidden={!isEditMode}
              className="w-75 w-sm-100 mx-auto mx-sm-0"
            >
              {loading ? "Actualizando..." : "Actualizar perfil"}
            </Button>
            <Button
              variant="secondary btn-ed-secondary"
              type="button"
              disabled={loading}
              hidden={!isEditMode}
              onClick={handleCancelClick}
              className="w-75 w-sm-100 mx-auto mx-sm-0"
            >
              Cancelar
            </Button>
          </div>

        </div>
        {/* "Spinner Inferior" */}
        <Loading visible={loading && isEditMode} />
      </Form>

      {/* Mensaje de tipo Toast */}
      <ToastMessage
        show={showToast}
        onClose={() => setShowToast(false)}
        type={toastType}
        body={toastMessage}
      />
    </Container >
  );
}

export default EditProfile;