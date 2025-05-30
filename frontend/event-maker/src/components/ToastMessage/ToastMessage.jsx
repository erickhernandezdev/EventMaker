import React from 'react';
import { Toast, ToastContainer } from 'react-bootstrap';

// "Mapa" que se utiliza para guardar las característica de los tipos de `toast`.
const typeToast = {
    success: {
        bg: 'success', title: 'Éxito', textColor: 'text-white'
    },
    error: {
        bg: 'danger', title: 'Error', textColor: 'text-white'
    },
    warning: {
        bg: 'warning', title: 'Advertencia', textColor: 'text-dark'
    },
    info: {
        bg: 'info', title: 'Información', textColor: 'text-dark'
    }
};

// "Alerta" o mensaje de tipo `toast` o "brindis"
const ToastMessage = ({ show, onClose, type = 'success', body, delay = 3000 }) => {
    const properties = typeToast[type] || typeToast.success;

    return (
        <ToastContainer position="top-end" className="p-3" style={{ zIndex: 10 }}>
            <Toast
                show={show} onClose={onClose} autohide delay={delay} bg={properties.bg}
            >
                <Toast.Header closeButton>
                    <strong className="me-auto">{properties.title}</strong>
                </Toast.Header>
                <Toast.Body className={properties.textColor}>{body}</Toast.Body>
            </Toast>
        </ToastContainer>
    );
};

export default ToastMessage;