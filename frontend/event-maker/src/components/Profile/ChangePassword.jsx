import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Form, Button, Container } from 'react-bootstrap';
import { changePassword } from '../../api/profile.js';
import Loading from '../Loading/Loading.jsx';
import FormField from '../FormField/FormField.jsx'; //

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
            await changePassword(data.currentPassword, data.newPassword);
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
                {/* Titulo */}
                <Form.Label className="fw-bold fs-3">
                    Cambiar contraseña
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
        </Container>
    );
}

export default ChangePassword;
