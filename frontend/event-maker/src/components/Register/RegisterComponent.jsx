import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Form, Button, Container } from 'react-bootstrap';
import { postRegister } from '../../api/register.js'
import FormField from '../FormField/FormField.jsx';
import { useNavigate } from "react-router-dom";
import Loading from "../Loading/Loading.jsx";
import { formatDateAPI } from '../Utilities/Utilities.jsx'
import "./RegisterComponent.css";
import ToastMessage from '../ToastMessage/ToastMessage.jsx';

function Register() {
  // Manejo de los estados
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

  // Para mostrar un simbolo de "cargando" mientras el API responde
  const [loading, setLoading] = useState(false);
  // Para la alerta "toast"
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');
  const [redirectMessage, setRedirectMessage] = useState('');

  // Iniciar el navegador de rutas
  const navigate = useNavigate();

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
      await postRegister(dataToSend);
      // Mostrar el mensaje de confirmación
      setToastType('success');
      setToastMessage("Usuario registrado correctamente.");
      setRedirectMessage("Redirigiendo...");
      reset()
      // Redireccionar el usuario a la página de iniciar sesión después de 5s
      setTimeout(() => {
        navigate("/login");
      }, 5000);
      // Mostramos el toast
    } catch (error) {
      setToastType('error');
      setRedirectMessage('');
      if (error.response) {
        const status = error.response.status;
        switch (status) {
          case 400:
            setToastMessage("Datos con formato inválido.");
            break;
          case 409:
            setToastMessage("¡Correo no disponible! Intenta con otro diferente.");
            break;
          case 500:
            setToastMessage("Error interno del servidor.");
            break;
          default:
            setToastMessage("Error inesperado.");
        }
      } else {
        setToastMessage("Error de conexión con el servidor.");
      }
    } finally {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setLoading(false);
      setShowToast(true);
    }
  };
  return (
    <Container className=" p-0 mt-3 mb-3 register-container">
      <Form onSubmit={handleSubmit(onSubmit)} noValidate className=''>
        <Form.Group className="mb-3 text-center" controlId="miCuenta">
          <Form.Label className="fw-bold fs-3">Registrarse</Form.Label>
        </Form.Group>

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
          isEditMode={true}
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
          isEditMode={true}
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
          isEditMode={true}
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
          isEditMode={true}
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
          isEditMode={true}
        />

        {/* Número de teléfono */}
        <FormField
          register={register}
          errors={errors}
          loading={loading}
          name="phone"
          label="Número de teléfono"
          placeholder="Ejemplo: 87654321"
          required={true}
          pattern={{
            value: /^\d{8}$/,
            message: "Debe tener 8 dígitos."
          }}
          isEditMode={true}
        />

        {/* Correo electrónico */}
        <FormField
          register={register}
          errors={errors}
          loading={loading}
          name="email"
          label="Correo electrónico registrado"
          placeholder="ejemplo@email.com"
          required={true}
          pattern={{
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "El correo debe contener '@' y un dominio válido."
          }}
          isEditMode={true}
        />

        {/* Nueva contraseña */}
        <FormField
          register={register}
          errors={errors}
          loading={loading}
          name="password"
          label="Contraseña"
          type="password"
          required={true}
          placeholder="Digite su contraseña"
          requiredText="Este campo es obligatorio."
          pattern={{
            value: /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>+\-/])[A-Za-z\d!@#$%^&*(),.?":{}|<>+\-/]{8,}$/,
            message: 'Debe contener al menos 8 caracteres, incluyendo una mayúscula, un número y un carácter especial.'
          }}
          isEditMode={true}
        />

        {/* Confirmar nueva contraseña */}
        <FormField
          register={register}
          errors={errors}
          loading={loading}
          name="confirmPassword"
          label="Confirma la contraseña"
          type="password"
          required={true}
          placeholder="Digite su contraseña nuevamente"
          requiredText="Este campo es obligatorio."
          isEditMode={true}
          // comparar con newPassword
          validate={(value) =>
            value === watch('password') || 'Las contraseñas no coinciden.'
          }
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
          isEditMode={true}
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
          isEditMode={true}
        />

        <Button variant="primary" type="submit" classname="mt-3 mb-3">
          {loading ? (
            <>
              <span role="status"></span>
              Registrando...
            </>
          ) : (
            "Registrarse"
          )}
        </Button>

        {/* "Spinner" */}
        <Loading visible={loading} />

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
    </Container >
  );
}


export default Register;
