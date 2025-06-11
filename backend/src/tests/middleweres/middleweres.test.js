import { describe, it, expect, vi, beforeEach } from 'vitest'
import jwt from 'jsonwebtoken'
import { authenticateSuperuser, authenticateAdmin, authenticateClient } from '../../middleware/authenticationRole.js'
import { authenticateJWT } from '../../middleware/authenticationJWT.js'

// la idea es simular el flujo que reciben los middlewere en el API
const mockRes = () => {
    const res = {}
    res.status = vi.fn().mockReturnValue(res)
    res.json = vi.fn().mockReturnValue(res)
    return res
}

describe('autenticación', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    describe('authenticateJWT', () => {
        it('solicitud sin jwt', () => {
            const req = { headers: {} }
            const res = mockRes()
            const next = vi.fn() // simular next()
            authenticateJWT(req, res, next)
            expect(res.status).toHaveBeenCalledWith(498)
            expect(res.json).toHaveBeenCalledWith({ message: "JWT no recibido" })
        })

        it('jwt inválido', () => {
            const req = { headers: { authorization: 'Bearer asd' } }
            const res = mockRes()
            const next = vi.fn()
            vi.spyOn(jwt, 'verify').mockImplementation((_t, _s, cb) => cb(new Error('Invalid token'), null))
            authenticateJWT(req, res, next)
            expect(res.status).toHaveBeenCalledWith(498)
            expect(res.json).toHaveBeenCalledWith({ message: "Sesión inválida o expirada" })
        })

        it('jwt válido', () => {
            const req = { headers: { authorization: 'Bearer token' } }
            const res = mockRes()
            const next = vi.fn()

            vi.spyOn(jwt, 'verify').mockImplementation((_t, _s, cb) => cb(null, { idUser: 1, email: 'juan@email.com', role: 'A' }))
            authenticateJWT(req, res, next)
            expect(req.user).toEqual({ idUser: 1, email: 'juan@email.com', role: 'A' })
            expect(next).toHaveBeenCalled()
        })
    })

    describe('authenticateSuperuser', () => {
        it('rol es S', () => {
            const req = { user: { role: 'S' } }
            const res = mockRes()
            const next = vi.fn()

            authenticateSuperuser(req, res, next)

            expect(next).toHaveBeenCalled()
        })

        it('rol no es S', () => {
            const req = { user: { role: 'A' } }
            const res = mockRes()
            const next = vi.fn()
            authenticateSuperuser(req, res, next)
            expect(res.status).toHaveBeenCalledWith(403)
            expect(res.json).toHaveBeenCalledWith({ mensaje: 'Usuario no cuenta con los permisos necesarios' })
        })
    })

    describe('authenticateAdmin', () => {
        it('rol es A', () => {
            const req = { user: { role: 'A' } }
            const res = mockRes()
            const next = vi.fn()

            authenticateAdmin(req, res, next)

            expect(next).toHaveBeenCalled()
        })

        it('rol es S', () => {
            const req = { user: { role: 'S' } }
            const res = mockRes()
            const next = vi.fn()

            authenticateAdmin(req, res, next)

            expect(next).toHaveBeenCalled()
        })

        it('no es A', () => {
            const req = { user: { role: 'C' } }
            const res = mockRes()
            const next = vi.fn()

            authenticateAdmin(req, res, next)

            expect(res.status).toHaveBeenCalledWith(403)
            expect(res.json).toHaveBeenCalledWith({ mensaje: 'Usuario no cuenta con los permisos necesarios' })
        })
    })

    describe('authenticateClient', () => {
        it('rol es C', () => {
            const req = { user: { role: 'C' } }
            const res = mockRes()
            const next = vi.fn()

            authenticateClient(req, res, next)

            expect(next).toHaveBeenCalled()
        })

        it('no es C', () => {
            const req = { user: { role: 'A' } }
            const res = mockRes()
            const next = vi.fn()

            authenticateClient(req, res, next)

            expect(res.status).toHaveBeenCalledWith(403)
            expect(res.json).toHaveBeenCalledWith({ mensaje: 'Usuario no cuenta con los permisos necesarios' })
        })
    })
})
