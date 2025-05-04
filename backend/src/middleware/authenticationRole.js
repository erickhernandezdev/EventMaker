
// Función para validar que el usuario sea `Superusuario`
export function authenticateSuperuser(req, res, next) {
    if (req.user.role !== 'S') {
        return res.status(403).json({ mensaje: 'Usuario no cuenta con los permisos necesarios' });
    }
    next()
}

// Función para validar que el usuario sea `Administrador`
export function authenticateAdmin(req, res, next) {
    console.log(req.user)
    if (req.user.role !== 'A') {
        return res.status(403).json({ mensaje: 'Usuario no cuenta con los permisos necesarios' });
    }
    next()
}

// Función para validar que el usuario sea `Administrador`
export function authenticateClient(req, res, next) {
    if (req.user.role !== 'C') {
        return res.status(403).json({ mensaje: 'Usuario no cuenta con los permisos necesarios' });
    }
    next()
}