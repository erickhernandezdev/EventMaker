import { describe, it, expect, vi, beforeEach } from 'vitest';
import * as db from '../../models/profileModel.js';
import * as loginModel from '../../models/loginModel.js';
import * as validators from '../../utils/validators.js';
import bcrypt from 'bcrypt';
import {
    getProfile,
    putDeactivateUser,
    putUpdateUser,
    putUpdatePassword
} from '../../controllers/profileController.js';

vi.mock('bcrypt');

// Utilidad para simular res
const mockRes = () => {
    const res = {};
    res.status = vi.fn().mockReturnValue(res);
    res.json = vi.fn().mockReturnValue(res);
    return res;
};

describe('profileController', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('getProfile devuelve correctamente los datos del usuario', async () => {
        vi.spyOn(db, 'getUserById').mockResolvedValue({ email: 'test@example.com' });

        const req = { user: { idUser: 1 } };
        const res = mockRes();

        await getProfile(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ profile: { email: 'test@example.com' } });
    });

    it('putDeactivateUser desactiva usuario si la contraseña es válida', async () => {
        vi.spyOn(loginModel, 'getPasswordHash').mockResolvedValue({ hash: 'hashed' });
        bcrypt.compare.mockResolvedValue(true);
        vi.spyOn(db, 'deactivateUser').mockResolvedValue(true);

        const req = { user: { email: 'test@mail.com', idUser: 1 }, body: { password: 'correcta' } };
        const res = mockRes();

        await putDeactivateUser(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ message: 'Usuario desactivado' });
    });

    it('putDeactivateUser responde con 401 si la contraseña es incorrecta', async () => {
        vi.spyOn(loginModel, 'getPasswordHash').mockResolvedValue({ hash: 'hashed' });
        bcrypt.compare.mockResolvedValue(false);

        const req = { user: { email: 'test@mail.com' }, body: { password: 'incorrecta' } };
        const res = mockRes();

        await putDeactivateUser(req, res);

        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith({ message: 'Contraseña incorrecta' });
    });

    it('putUpdateUser actualiza el usuario si todo es válido', async () => {
        vi.spyOn(validators, 'validateUserInformation').mockReturnValue('valid');
        vi.spyOn(db, 'updateUser').mockResolvedValue(true);

        const req = {
            user: { idUser: 1 },
            body: {
                firstName: 'Juan',
                middleName: 'C',
                lastName1: 'Pérez',
                lastName2: 'Gómez',
                documentId: '123456789',
                birthDate: '1990-01-01',
                phone: '88888888',
                address: 'CR CR CR'
            }
        };
        const res = mockRes();

        await putUpdateUser(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ message: 'Usuario actualizado correctamente' });
    });

    it('putUpdateUser retorna 400 si los datos no son válidos', async () => {
        vi.spyOn(validators, 'validateUserInformation').mockReturnValue('Error en dirección');

        const req = { user: { idUser: 1 }, body: {} };
        const res = mockRes();

        await putUpdateUser(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({ message: 'Datos con formato no válido', details: 'Error en dirección' });
    });

    it('putUpdatePassword actualiza si contraseña actual es correcta y nueva válida', async () => {
        vi.spyOn(loginModel, 'getPasswordHash').mockResolvedValue({ hash: 'hashed' });
        bcrypt.compare.mockResolvedValue(true);
        bcrypt.hash.mockResolvedValue('newHash');
        vi.spyOn(db, 'updateUserPassword').mockResolvedValue(true);

        const req = {
            user: { email: 'test@mail.com', idUser: 1 },
            body: { currentPassword: 'vieja123', newPassword: 'Nueva123!' }
        };
        const res = mockRes();

        await putUpdatePassword(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ message: 'Contraseña actualizada correctamente' });
    });

    it('putUpdatePassword responde con 400 si formato no es válido', async () => {
        const req = {
            user: { email: 'test@mail.com' },
            body: { currentPassword: 'vieja', newPassword: 'invalida' }
        };
        const res = mockRes();

        await putUpdatePassword(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({ message: 'Formato de la nueva contraseña no válido' });
    });

    it('putUpdatePassword responde con 401 si contraseña actual incorrecta', async () => {
        vi.spyOn(loginModel, 'getPasswordHash').mockResolvedValue({ hash: 'hashed' });
        bcrypt.compare.mockResolvedValue(false);

        const req = {
            user: { email: 'test@mail.com' },
            body: { currentPassword: 'mal', newPassword: 'Valida123!' }
        };
        const res = mockRes();

        await putUpdatePassword(req, res);

        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith({ message: 'Contraseña actual incorrecta' });
    });
});