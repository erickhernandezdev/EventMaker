import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import express from 'express';
import routerLogin from '../../routes/loginRoutes.js';
import * as loginModel from '../../models/loginModel.js';
import * as validators from '../../utils/validators.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
// App para pruebas
const app = express();
app.use(express.json());
app.use('/', routerLogin);

// Mocks
vi.mock('bcrypt');
vi.mock('jsonwebtoken');

describe('POST /login', () => {
    const validEmail = 'test@example.com';
    const validPassword = 'Password4$';
    const fakeUser = {
        idUser: 1,
        hash: 'hashedPassword',
        email: validEmail,
        role: 'C',
        state: 'A',
    };
    beforeEach(() => {
        vi.clearAllMocks();
    });
    it(' autenticación correcta', async () => {
        vi.spyOn(validators, 'validateEmailPassword').mockReturnValue('valid');
        vi.spyOn(loginModel, 'getPasswordHash').mockResolvedValue(fakeUser);
        vi.spyOn(bcrypt, 'compare').mockResolvedValue(true);
        vi.spyOn(jwt, 'sign').mockReturnValue('fake-jwt');
        const res = await request(app).post('/login').send({
            email: validEmail,
            password: validPassword,
        });
        expect(res.status).toBe(200);
        expect(res.body.jwt).toBe('fake-jwt');
        expect(res.body.email).toBe(validEmail);
        expect(res.body.role).toBe(fakeUser.role);
    });

    it('formato inválido de email o contraseña rechazado', async () => {
        vi.spyOn(validators, 'validateEmailPassword').mockReturnValue('Formato inválido');

        const res = await request(app).post('/login').send({
            email: 'email',
            password: 'b123ad',
        });
        expect(res.status).toBe(400);
        expect(res.body.message).toBe('Datos con formato no válido');
    });

    it('rechazar usuario no existe', async () => {
        vi.spyOn(validators, 'validateEmailPassword').mockReturnValue('valid');
        vi.spyOn(loginModel, 'getPasswordHash').mockResolvedValue(null);
        const res = await request(app).post('/login').send({
            email: validEmail,
            password: validPassword,
        });
        expect(res.status).toBe(401);
        expect(res.body.message).toBe('Credenciales inválidos');
    });

    it('rechazar usuario inactivo', async () => {
        vi.spyOn(validators, 'validateEmailPassword').mockReturnValue('valid');
        vi.spyOn(loginModel, 'getPasswordHash').mockResolvedValue({ ...fakeUser, state: 'I' });
        vi.spyOn(bcrypt, 'compare').mockResolvedValue(true);
        const res = await request(app).post('/login').send({
            email: validEmail,
            password: validPassword,
        });

        expect(res.status).toBe(403);
        expect(res.body.message).toBe('Usuario inactivo');
    });

    it('rechazar contraseña incorrecta', async () => {
        vi.spyOn(validators, 'validateEmailPassword').mockReturnValue('valid');
        vi.spyOn(loginModel, 'getPasswordHash').mockResolvedValue(fakeUser);
        vi.spyOn(bcrypt, 'compare').mockResolvedValue(false);

        const res = await request(app).post('/login').send({
            email: validEmail,
            password: 'WrongPassword1!',
        });

        expect(res.status).toBe(401);
        expect(res.body.message).toBe('Credenciales inválidos');
    });
});
