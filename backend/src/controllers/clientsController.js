import { getClientListFromDB } from "../models/clientsModels.js";
export async function getClientsList(req, res) {
    try {
        const clientsList = await getClientListFromDB()
        res.status(200).json({ clients: clientsList })
    } catch (error) {
        res.status(500).json({ error: "Error del servidor", message: error.message });
    }
}
