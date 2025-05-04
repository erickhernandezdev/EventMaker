import bcrypt from "bcrypt";
import { insertPerson } from "../models/registerModel.js";


export async function postRegister(req, res) {
    try {
        // hash + salt con esfuerzo de 10:
        const { password, email, firstName, middleName,
            lastName1, lastName2, documentId, birthDate, phone,
            address, role } = req.body;
        // validar:
        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await insertPerson({
            email, hash: hashedPassword, firstName,
            middleName, lastName1, lastName2, documentId, birthDate,
            phone, address, role
        });
        console.log(result)
        res.status(201).json({ message: "Registro exitoso" });
    } catch (error) {
        res.status(500).json({ error: "Error del servidor", details: error.message });
    }
}