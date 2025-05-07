import { getClientListFromDB } from "../models/clientsModels.js";
import { getUserById } from "../models/profileModel.js";

// Función utilizada para devolver la lista de clientes 
export async function getClientsList(req, res) {
    try {
        const clientsList = await getClientListFromDB()
        res.status(200).json({ clients: clientsList })
    } catch (error) {
        res.status(500).json({ error: "Error del servidor", message: error.message });
    }
}

// Función que se utiliza para obtener la información de un cliente en especifico
export async function getClientById(req, res) {
    try {
        // ID se extrae del URL
        const clientInformation = await getUserById(req.params.id, 'C')
        if (clientInformation) {
            res.status(200).json({ profile: clientInformation })
        } else {
            res.status(400).json({ message: "Cliente no existe" })
        }

    } catch (error) {
        res.status(500).json({ error: "Error del servidor", message: error.message });
    }
}

