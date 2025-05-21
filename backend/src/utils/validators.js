// Validar email y contraseña
export function validateEmailPassword(email, password) {
    // Email con formato válido
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email))
        return "El correo electrónico no tiene un formato válido.";
    // Validar contraseña con mínimo 8 caracteres, 1 mayúscula, 1 número, 1 carácter especial
    // Los "?=" son para definir los 'lookahead'
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>+-/])[A-Za-z\d!@#$%^&*(),.?":{}|<>+-/]{8,}$/;
    if (!passwordRegex.test(password))
        return "La contraseña debe tener al menos 8 caracteres, 1 mayúscula, 1 número y 1 carácter especial.";
    return "valid";
}

// Función utilizada para validar que la información del usuario tenga un formato correcto.
// Se puede usar para registrar o modificar usuarios.
export function validateUserInformation(information, rol) {
    const resultPassEmail = validateEmailPassword(information.email, information.password)
    if (resultPassEmail != "valid")
        return resultPassEmail
    // Nombres y apellidos con mínimo 2 caracteres y la primera letra en mayúscula
    const nameRegex = /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]{1,}$/;
    // nombres
    if (!nameRegex.test(information.firstName))
        return "El primer nombre debe tener al menos 2 caracteres y comenzar con mayúscula.";
    if (!nameRegex.test(information.lastName1))
        return "El primer apellido debe tener al menos 2 caracteres y comenzar con mayúscula.";
    // apellidos
    if (information.middleName && !nameRegex.test(information.middleName))
        return "El segundo nombre (*) debe tener al menos 2 caracteres y comenzar con mayúscula.";
    if (information.lastName2 && !nameRegex.test(information.lastName2))
        return "El segundo apellido (*) debe tener al menos 2 caracteres y comenzar con mayúscula.";

    // Documento de identidad con 9 dígitos
    if (!/^\d{9}$/.test(information.documentId))
        return "El documento de identidad debe tener 9 dígitos.";

    // Teléfono con 8 dígitos exactos
    if (!/^\d{8}$/.test(information.phone))
        return "El número de teléfono debe tener 8 dígitos.";

    // Fecha en formato dd-mm-yyyy (días y meses con ceros iniciales)
    if (!/^(0[1-9]|[12][0-9]|3[01])-(0[1-9]|1[0-2])-\d{4}$/.test(information.birthDate))
        return "La fecha debe estar en formato dd-mm-yyyy.";

    // Rol debe ser 'C' o 'A'
    if (information.role != rol)
        return `El rol debe ser '${rol}'`;

    // Dirección con al menos 3 palabras
    if (!information.address || information.address.trim().split(/\s+/).length < 3)
        return "La dirección debe contener al menos 3 palabras.";

    return "valid";
}
