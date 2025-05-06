import { getUserById, deactivateUser } from "../models/profileModel.js";
import { getPasswordHash } from "../models/loginModel.js";
import bcrypt from "bcrypt";

// Función que se usa para obtener la información del usuario
export async function getProfile(req, res) {
    try {
        const userInformation = await getUserById({ idUser: req.user.idUser })
        res.status(200).json({ profile: userInformation })
    } catch (error) {
        res.status(500).json({ error: "Error del servidor", message: error.message });
    }
}


// Función que se utiliza para desactivar un usuario
export async function putDeactivateUser(req, res) {
    try {
        getPasswordHash
        // Obtener el hash asociada al correo y los datos del usuario
        const userInformation = await getPasswordHash({ email: req.user.email })
        // verificar que la contraseña sea correcta
        if (!(await bcrypt.compare(req.body.password, userInformation.hash))) {
            res.status(401).json({ message: "Contraseña incorrecta" })
            return
        }
        // desactivar el correo
        if (await deactivateUser({ idUser: req.user.idUser })) {
            res.status(200).json({ message: "Usuario desactivado" })
        } else {
            res.status(500).json({ error: "Error inesperado" })
        }

    } catch (error) {
        res.status(500).json({ error: "Error del servidor", message: error.message });
    }
}
