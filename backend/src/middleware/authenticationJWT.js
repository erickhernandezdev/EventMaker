import jwt from "jsonwebtoken";

// Función que se utiliza para validad que el JWT sea válido
export function authenticateJWT(req, res, next) {
    // Obtenemos el header
    const authHeader = req.headers['authorization']
    // Extraemos en token
    const token = authHeader && authHeader.split(' ')[1]
    // Si no se cuenta con un token, no se dá permite de pasar al controlador
    if (!token)
        return res.status(401).json({ message: "JWT no recibido" });
    // Verificar que JWT sea válido
    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
        if (err)
            return res.status(403).json({ message: "Sesión inválida o expirada" })
        // Token válido, pasar al controlador
        req.user = user
        next()
    })
}