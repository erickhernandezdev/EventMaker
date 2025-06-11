import { describe, it, expect, vi, beforeEach } from 'vitest'
import { postRegister } from '../../controllers/registerController.js'
import * as registerModel from '../../models/registerModel.js'
import * as commonModel from '../../models/commonModel.js'
import * as validators from '../../utils/validators.js'
import bcrypt from 'bcrypt'

// Mocks
const mockRes = () => {
    const res = {}
    res.status = vi.fn().mockReturnValue(res)
    res.json = vi.fn().mockReturnValue(res)
    return res
}

describe('postRegister', () => {
    const validBody = {
        email: 'juancarlos@gmail.com',
        password: 'Pasword4$!',
        firstName: 'Juan',
        lastName1: 'Perez',
        documentId: '123456789',
        birthDate: '01-01-1990',
        phone: '88888888',
        address: 'Calle el Descanso Eterno.',
        role: 'C'
    }

    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('Formato no válido', async () => {
        vi.spyOn(validators, 'validateUserInformation').mockReturnValue('El email es inválido')
        const req = { body: validBody }
        const res = mockRes()
        await postRegister(req, res)
        expect(res.status).toHaveBeenCalledWith(400)
        expect(res.json).toHaveBeenCalledWith({
            message: 'Datos con formato no válido',
            details: 'El email es inválido'
        })
    })

    it('Formato válido pero correo registrado', async () => {
        vi.spyOn(validators, 'validateUserInformation').mockReturnValue('valid')
        vi.spyOn(commonModel, 'isEmailRepeated').mockResolvedValue(true)

        const req = { body: validBody }
        const res = mockRes()
        await postRegister(req, res)

        expect(res.status).toHaveBeenCalledWith(409)
        expect(res.json).toHaveBeenCalledWith({
            message: 'Correo no disponible',
            email: validBody.email
        })
    })

    it('registro Ok', async () => {
        vi.spyOn(validators, 'validateUserInformation').mockReturnValue('valid')
        vi.spyOn(commonModel, 'isEmailRepeated').mockResolvedValue(false)
        vi.spyOn(registerModel, 'insertPerson').mockResolvedValue({ success: true })
        vi.spyOn(bcrypt, 'hash').mockResolvedValue('hashed123')

        const req = { body: validBody }
        const res = mockRes()
        await postRegister(req, res)

        expect(res.status).toHaveBeenCalledWith(201)
        expect(res.json).toHaveBeenCalledWith({
            message: 'Registro exitoso',
            email: validBody.email
        })
    })

    it('Error en la BD', async () => {
        vi.spyOn(validators, 'validateUserInformation').mockReturnValue('valid')
        vi.spyOn(commonModel, 'isEmailRepeated').mockRejectedValue(new Error('Murió la BD'))
        const req = { body: validBody }
        const res = mockRes()

        await postRegister(req, res)

        expect(res.status).toHaveBeenCalledWith(500)
        expect(res.json).toHaveBeenCalledWith({
            error: 'Error del servidor',
            message: 'Murió la BD'
        })
    })
})
