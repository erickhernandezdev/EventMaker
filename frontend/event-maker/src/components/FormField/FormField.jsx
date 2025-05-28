import React from 'react';
import { Form } from 'react-bootstrap';


// Función que se utiliza para imprimir las fechas con formato dd-mm-yyyy
const formatDate = (date) => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // los meses empiezan en 0
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
};

// Se válida por aparte los formatos de fecha:
function validateDateField(value, requiredText, options = {}) {
    if (!value) return requiredText;

    const { minDate, maxDate, minAge } = options;

    // Validar formato YYYY-MM-DD
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return 'El formato de la fecha debe ser dd/mm/aaaa.';
    }

    const inputDate = new Date(value);

    // Si el usuario no paso los valores, usar los 'default'
    const min = new Date(minDate || '1900-01-02');
    const max = new Date(maxDate || new Date().toISOString().split('T')[0]);
    max.setHours(0, 0, 0, 0);

    if (inputDate < min) {
        return `La fecha no puede ser anterior a ${formatDate(min)}.`;
    }
    if (inputDate > max) {
        return `La fecha no puede ser posterior a ${formatDate(max)}.`;
    }
    // verificar edad
    if (minAge != null) {
        const today = new Date();
        const minAllowedDate = new Date(today.getFullYear() - minAge, today.getMonth(), today.getDate());
        if (inputDate > minAllowedDate) {
            return `Debes tener al menos ${minAge} años.`;
        }
    }
    return true;
}

// Componente utilizado para construir los campos de los formularios 
const FormField = ({
    register,
    errors,
    loading,
    name,
    label,
    type = 'text',
    placeholder = '',
    required = false,
    requiredText = 'Este campo es obligatorio.',
    pattern = null,
    disabled = false,
    as = undefined,
    rows = undefined,
    isEditMode = false,
    minDate = null,
    maxDate = null,
    minAge = null
}) => {
    const validationOptions = {
        ...(required && { required: requiredText }),
        ...(pattern && { pattern }),
        validate: value => {
            if (type === 'date') {
                return validateDateField(value, requiredText, { minDate, maxDate, minAge });
            }
            if (pattern && value) {
                const regex = new RegExp(pattern.value);
                if (!regex.test(value)) return pattern.message;
            }
            return true;
        },
    };

    return (
        <Form.Group className="mb-3" controlId={`form${name}`}>
            <Form.Label>
                {label} {required && isEditMode ? '*' : ''}
            </Form.Label>
            <Form.Control
                type={type}
                placeholder={placeholder}
                isInvalid={!!errors[name]}
                as={as}
                rows={rows}
                disabled={loading || disabled}
                {...register(name, validationOptions)}
            />
            <Form.Control.Feedback type="invalid">
                {errors[name]?.message}
            </Form.Control.Feedback>
        </Form.Group>
    );
};

export default FormField;