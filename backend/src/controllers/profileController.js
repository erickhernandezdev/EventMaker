import { getUserById, deactivateUser, updateUser, updateUserPassword, getReservationHistoryById } from "../models/profileModel.js";
import { getPasswordHash } from "../models/loginModel.js";
import bcrypt from "bcrypt";
import { validateUserInformation } from "../utils/validators.js";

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


export async function putUpdateUser(req, res) {
    try {
        const {
            //password,
            firstName, middleName,
            lastName1, lastName2, documentId, birthDate,
            phone, address
        } = req.body;
        // Validar el formato de los datos antes de verificar contraseña
        const dataFormat = validateUserInformation({
            password: "Formato123+", email: "valido@gmail.com", firstName, middleName, lastName1,
            lastName2, documentId, birthDate, phone, address, role: 'C'
        }, 'C'); // 'U' para operación de actualización
        if (dataFormat !== "valid") {
            res.status(400).json({ message: "Datos con formato no válido", details: dataFormat });
            return;
        }
        // Obtener el hash asociada al correo 
        // const userInformation = await getPasswordHash({ email: req.user.email });
        // Verificar que la contraseña actual sea correcta
        //if (!(await bcrypt.compare(password, userInformation.hash))) {
        //    res.status(401).json({ message: "Contraseña incorrecta" });
        //    return;
        //}
        // Ejecutar la actualización
        if (await updateUser({
            idUser: req.user.idUser,
            firstName, middleName,
            lastName1, lastName2, documentId,
            birthDate, phone, address
        })) {
            res.status(200).json({ message: "Usuario actualizado correctamente" });
        } else {
            res.status(500).json({ error: "Error inesperado" });
        }

    } catch (error) {
        res.status(500).json({ error: "Error del servidor", message: error.message });
    }
}

// Función que se utiliza para actualizar la contraseña
export async function putUpdatePassword(req, res) {
    try {
        const { currentPassword, newPassword } = req.body;
        // Validar el formato de la nueva contraseña
        const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>+-/])[A-Za-z\d!@#$%^&*(),.?":{}|<>+-/]{8,}$/;
        if (!passwordRegex.test(newPassword)) {
            res.status(400).json({ message: "Formato de la nueva contraseña no válido" })
            return
        }
        // Obtener el hash actual del usuario
        const userInformation = await getPasswordHash({ email: req.user.email })
        // Verificar contraseña actual
        const passwordMatch = await bcrypt.compare(currentPassword, userInformation.hash)
        if (!passwordMatch) {
            res.status(401).json({ message: "Contraseña actual incorrecta" })
            return
        }
        // Hashear la nueva contraseña
        const newHash = await bcrypt.hash(newPassword, 10);
        // Actualizar contraseña en la base de datos
        const updated = await updateUserPassword({
            idUser: req.user.idUser,
            hash: newHash
        });
        if (updated) {
            res.status(200).json({ message: "Contraseña actualizada correctamente" });
        } else {
            res.status(500).json({ error: "Error inesperado" });
        }
    } catch (error) {
        res.status(500).json({ error: "Error del servidor", message: error.message });
    }
}

// Función que se usa para obtener la información de las reservas
export async function getReservation(req, res) {
    try {
        const userReservations = await getReservationsById(req.user.idUser);
        res.status(200).json(userReservations);
    } catch (error) {
        res.status(500).json({ error: "Error del servidor", message: error.message });
    }
}

// Se encarga de obtener todos los tipos de equipo de la base de datos
export const getReservations = async (req, res) => {
    try {
        const reservaciones = await getReservationHistoryById(req.user.idUser);

        res.json(reservaciones);
    } catch (error) {
        console.error("Error en el controlador:", error);
        res.status(500).json({ error: "Error al obtener el historial de reservaciones." });
    }
};