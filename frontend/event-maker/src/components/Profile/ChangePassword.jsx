import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Form, Button, Container } from 'react-bootstrap';
import { changePassword } from '../../api/profile.js';
import Loading from '../Loading/Loading.jsx';
import FormField from '../FormField/FormField.jsx';
import ToastMessage from '../ToastMessage/ToastMessage.jsx';


import './Profile.css';

function ChangePassword() {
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
    // Para la alerta "toast"
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const [toastType, setToastType] = useState('success');

    // Se ejecuta cuando se envía el formulario 
    const onSubmit = async (data) => {
        setLoading(true);

        try {
            await changePassword(data.currentPassword, data.newPassword);
            setToastMessage('¡Contraseña actualizada!');
            setToastType('success')
            reset();
        } catch (error) {
            setToastType('error');
            if (error.response) {
                if (error.response.status === 400) {
                    setToastMessage('Nueva contraseña no válida');
                } else if (error.response.status === 401) {
                    setToastMessage('Contraseña actual incorrecta');
                } else {
                    setToastMessage('No se pudo actualizar la contraseña');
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
        <Container className="w-80 p-4 bg-light rounded shadow-sm mt-3 mb-5">
            <Form onSubmit={handleSubmit(onSubmit)} noValidate className='transparent-box'>
                {/* Titulo */}
                <Form.Label className="fw-bold fs-3">
                    Cambiar Contraseña
                </Form.Label>
                <Form.Text className="text-muted m-0">
                    <p className="text-justify">
                        La nueva contraseña debe contener al menos 8 caracteres, incluyendo una mayúscula, un número y un carácter especial.
                    </p>
                </Form.Text>

                {/* Contraseña actual */}
                <FormField
                    register={register}
                    errors={errors}
                    loading={loading}
                    name="currentPassword"
                    label="Contraseña actual "
                    type="password"
                    required
                    requiredText="Este campo es obligatorio."
                    isEditMode={true}
                />

                {/* Nueva contraseña */}
                <FormField
                    register={register}
                    errors={errors}
                    loading={loading}
                    name="newPassword"
                    label="Nueva contraseña"
                    type="password"
                    required
                    requiredText="Este campo es obligatorio."
                    pattern={{
                        value: /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>+\-/])[A-Za-z\d!@#$%^&*(),.?":{}|<>+\-/]{8,}$/,
                        message: 'El formato de la contraseña es incorrecto.'
                    }}
                    isEditMode={true}
                />

                {/* Confirmar nueva contraseña */}
                <FormField
                    register={register}
                    errors={errors}
                    loading={loading}
                    name="confirmNewPassword"
                    label="Confirma la nueva contraseña"
                    type="password"
                    required
                    requiredText="Este campo es obligatorio."
                    isEditMode={true}
                    // comparar con newPassword
                    validate={(value) =>
                        value === watch('newPassword') || 'Las contraseñas no coinciden.'
                    }
                />

                <Button variant="primary" type="submit" disabled={loading}>
                    {loading ? 'Cambiando contraseña...' : 'Cambiar contraseña'}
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
            />
        </Container>
    );
}

export default ChangePassword;
