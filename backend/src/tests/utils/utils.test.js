import { describe, it, expect } from 'vitest';
import { validateEmailPassword, validateUserInformation } from '../../utils/validators.js';

describe('validateEmailPassword', () => {
    it('error si email inválido', () => {
        expect(validateEmailPassword('correo', 'Password1!'))
            .toBe('El correo electrónico no tiene un formato válido.');
    });

    it('error si contraseña inválida', () => {
        expect(validateEmailPassword('test@example.com', 'pass'))
            .toBe('La contraseña debe tener al menos 8 caracteres, 1 mayúscula, 1 número y 1 carácter especial.');
    });

    it('valid si email y contraseña válidos', () => {
        expect(validateEmailPassword('test@example.com', 'Password1!')).toBe('valid');
    });
});

describe('validateUserInformation', () => {
    const validUser = {
        email: 'juancarlos1992@gmail.com',
        password: 'Password4$',
        firstName: 'Juan',
        lastName1: 'Pérez',
        middleName: 'Carlos',
        lastName2: 'Gómez',
        documentId: '123456789',
        phone: '88888888',
        birthDate: '10-10-1990',
        role: 'C',
        address: 'Asd asd asd'
    };

    it('error si email o contraseña inválidos', () => {
        const user = { ...validUser, email: 'malo' };
        expect(validateUserInformation(user, 'C')).toBe('El correo electrónico no tiene un formato válido.');
    });

    it('error si primer nombre es inválido', () => {
        const user = { ...validUser, firstName: 'juan' };
        expect(validateUserInformation(user, 'C')).toBe('El primer nombre debe tener al menos 2 caracteres y comenzar con mayúscula.');
    });

    it('error si el apellido es inválido', () => {
        const user = { ...validUser, lastName1: 'pérez' };
        expect(validateUserInformation(user, 'C')).toBe('El primer apellido debe tener al menos 2 caracteres y comenzar con mayúscula.');
    });

    it('error si el segundo nombre inválido', () => {
        const user = { ...validUser, middleName: 'carlos' };
        expect(validateUserInformation(user, 'C')).toBe('El segundo nombre (*) debe tener al menos 2 caracteres y comenzar con mayúscula.');
    });

    it('error si segundo apellido inválido', () => {
        const user = { ...validUser, lastName2: 'gómez' };
        expect(validateUserInformation(user, 'C')).toBe('El segundo apellido (*) debe tener al menos 2 caracteres y comenzar con mayúscula.');
    });

    it('error si documento no tiene 9 dígitos', () => {
        const user = { ...validUser, documentId: '123' };
        expect(validateUserInformation(user, 'C')).toBe('El documento de identidad debe tener 9 dígitos.');
    });

    it('error si teléfono no tiene 8 dígitos', () => {
        const user = { ...validUser, phone: '123' };
        expect(validateUserInformation(user, 'C')).toBe('El número de teléfono debe tener 8 dígitos.');
    });

    it('error si la fecha incorrecto', () => {
        const user = { ...validUser, birthDate: '1990-10-10' };
        expect(validateUserInformation(user, 'C')).toBe('La fecha debe estar en formato dd-mm-yyyy.');
    });

    it('error en rol', () => {
        const user = { ...validUser, role: 'A' };
        expect(validateUserInformation(user, 'C')).toBe(`El rol debe ser 'C'`);
    });

    it('error en dirección', () => {
        const user = { ...validUser, address: 'Solo una' };
        expect(validateUserInformation(user, 'C')).toBe('La dirección debe contener al menos 3 palabras.');
    });

    it(' "valid" si usuario válido', () => {
        expect(validateUserInformation(validUser, 'C')).toBe('valid');
    });
});
