import bcrypt from "bcrypt";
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
            res.status(200).json({
                message: "Inicio de sesión exitoso",
                email: req.body.email, userID: userInformation.userID,
                rol: userInformation.rol
            })
            return
        }
        res.status(401).json({ message: "Credenciales inválidos" });
        return
    } catch (error) {
        res.status(500).json({ error: "Error del servidor", message: error.message });
    }
}
