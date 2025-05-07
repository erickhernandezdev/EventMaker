import bcrypt from "bcrypt";
import { insertPerson } from "../models/registerModel.js";
import { isEmailRepeated } from "../models/commonModel.js";
import { validateUserInformation } from "../utils/validators.js"


export async function postRegister(req, res) {
    try {
        // hash + salt con esfuerzo de 10:
        const { password, email, firstName, middleName,
            lastName1, lastName2, documentId, birthDate, phone,
            address, role } = req.body;
        // validar el formato de los datos
        const dataFormat = validateUserInformation({
            password, email, firstName, middleName, lastName1,
            lastName2, documentId, birthDate, phone, address, role
        }, 'C');
        if (dataFormat !== "valid") {
            res.status(400).json({ message: "Datos con formato no válido", details: dataFormat })
            return
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        // Validar que el correo no este ocupado por otro usuario: 
        if (await isEmailRepeated({ email })) {
            res.status(409).json({ message: "Correo no disponible", email: email })
            return
        }
        const result = await insertPerson({
            email, hash: hashedPassword, firstName,
            middleName, lastName1, lastName2, documentId, birthDate,
            phone, address, role
        });
        // TODO: remover el console.log()
        console.log(result)
        res.status(201).json({ message: "Registro exitoso", email: email });

    } catch (error) {
        res.status(500).json({ error: "Error del servidor", message: error.message });
        console.log(error);
    }
}