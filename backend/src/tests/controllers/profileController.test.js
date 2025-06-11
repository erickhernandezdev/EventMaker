// tests/profileController.test.js
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { getProfile, putUpdateUser } from '../../controllers/profileController.js'
import * as db from '../../config/databaseConfig.js'

// Simular req y res
const mockRes = () => {
    const res = {}
    res.status = vi.fn().mockReturnValue(res)
    res.json = vi.fn().mockReturnValue(res)
    return res
}

describe('profileController', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })
    // Obtener EL perfil
    it('getProfile', async () => {
        // executeQueryGetAll siempre va a "devolver" los mismos datos
        vi.spyOn(db, 'executeQueryGetAll').mockResolvedValue({
            rows: [[
                'valido@gmail.com', 'Juan', 'Carlos', 'Pérez', 'Gómez',
                '123456789', '01-01-1990', '88888888', 'ASD ASD ASD',
                '02-11-1994', 'A', 'C'
            ]]
        })
        const req = { user: { idUser: 1 } }
        const res = mockRes()
        await getProfile(req, res)
        expect(res.status).toHaveBeenCalledWith(200)
        expect(res.json).toHaveBeenCalled()
    })

    it('putUpdateUser', async () => {
        // este código hace que executeQueryGetAll siempre responda con lo indicado 
        vi.spyOn(db, 'executeQueryGetAll').mockResolvedValue({ rowsAffected: 1 })
        const req = {
            user: { idUser: 1 },
            body: {
                firstName: 'Juan',
                lastName1: 'Pérez',
                documentId: '123456789',
                birthDate: '01-01-1990', phone: '88888888',
                address: 'Calle ya no quiero más'
            }
        }
        const res = mockRes()
        await putUpdateUser(req, res)
        expect(res.status).toHaveBeenCalledWith(200)
        expect(res.json).toHaveBeenCalledWith({ message: 'Usuario actualizado correctamente' })
    })

})

