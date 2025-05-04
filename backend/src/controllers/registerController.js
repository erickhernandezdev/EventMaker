import bcrypt from "bcrypt";
import { insertPerson } from "../models/registerModel.js";
import { isEmailRepeated } from "../models/commonModel.js";


export async function postRegister(req, res) {
    try {
        // hash + salt con esfuerzo de 10:
        const { password, email, firstName, middleName,
            lastName1, lastName2, documentId, birthDate, phone,
            address, role } = req.body;
        // validar:
        const hashedPassword = await bcrypt.hash(password, 10);
        // Validar que el correo no este ocupado por otro usuario: 
        if (await isEmailRepeated({ email })) {
            res.status(409).json({ message: "Correo no disponible", email: email })
        } else {
            const result = await insertPerson({
                email, hash: hashedPassword, firstName,
                middleName, lastName1, lastName2, documentId, birthDate,
                phone, address, role
            });
            console.log(result)
            res.status(201).json({ message: "Registro exitoso", email: email });
        }

    } catch (error) {
        res.status(500).json({ error: "Error del servidor", message: error.message });
    }
}