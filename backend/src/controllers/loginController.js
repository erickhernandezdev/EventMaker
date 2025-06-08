import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { getPasswordHash } from "../models/loginModel.js";
import { validateEmailPassword } from "../utils/validators.js";

export async function postLogin(req, res) {
    try {
        // Validar el formato email y contraseña
        const dataFormat = validateEmailPassword(req.body.email, req.body.password);
        if (dataFormat !== "valid") {
            res.status(400).json({ message: "Datos con formato no válido", details: dataFormat })
            return
        }
        // Obtener el hash asociada al correo y los datos del usuario
        const userInformation = await getPasswordHash({ email: req.body.email })
        if (!userInformation) {
            res.status(401).json({ message: "Credenciales inválidos" });
            return
        }
        // Comparar el hash con la contraseña
        if (await bcrypt.compare(req.body.password, userInformation.hash)) {
            // revisar que el usuario este activo
            if (userInformation.state !== 'A') {
                res.status(403).json({ message: "Usuario inactivo" });
                return
            }
            // Generar el JWT que expira en 5 min
            const token = jwt.sign({
                // Notar que estos son los datos que se pueden extraer el jwt, tanto el email como
                // el user ID se pueden usar para realizar consultas a la base de datos. El rol es
                // para verificar que el usuario tiene permisos para realizar la acción. 
                email: req.body.email,
                idUser: userInformation.idUser,
                role: userInformation.role
            }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "90min" })
            // Responder con el JWT y la información asociada
            res.status(200).json({
                jwt: token,
                message: "Inicio de sesión exitoso",
                email: req.body.email,
                role: userInformation.role,
                idUser: userInformation.idUser
            })
            return
        }
        res.status(401).json({ message: "Credenciales inválidos" });
        return
    } catch (error) {
        res.status(500).json({ error: "Error del servidor", message: error.message });
        console.log(error.message);
    }
}
