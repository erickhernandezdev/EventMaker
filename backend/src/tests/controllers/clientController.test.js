import request from 'supertest';
import express from 'express';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getClientsList } from '../../controllers/clientsController.js';
import * as clientsModel from '../../models/clientsModels.js';

const app = express();
app.get('/clients', getClientsList);

describe('GET /clients - getClientsList', () => {
    beforeEach(() => {
        vi.restoreAllMocks();
    });

    it('clientes con cod. html 200', async () => {
        const mockClients = [
            { id: 1, name: 'Client' },
            { id: 2, name: 'Client' }
        ];

        vi.spyOn(clientsModel, 'getClientListFromDB').mockResolvedValue(mockClients);
        const res = await request(app).get('/clients');

        expect(res.status).toBe(200);
        expect(res.body).toEqual(mockClients);
    });

    it('responder con en bd', async () => {
        vi.spyOn(clientsModel, 'getClientListFromDB').mockRejectedValue(new Error('DB error'));

        const res = await request(app).get('/clients');

        expect(res.status).toBe(500);
        expect(res.body).toHaveProperty('error', 'Error del servidor');
        expect(res.body).toHaveProperty('message', 'DB error');
    });
});
