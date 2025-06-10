import { getClientListFromDB, searchClientsModel, searchClientByFilterModel } from "../models/clientsModels.js";
import { getUserById } from "../models/profileModel.js";

// Función utilizada para devolver la lista de clientes 
export async function getClientsList(req, res) {
    try {
        const clientsList = await getClientListFromDB();
        res.status(200).json(clientsList);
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

// Controlador para búsqueda de clientes
export async function searchClientController(req, res) {
    const q = (req.query.q || "").toLowerCase();
    try {
        const resultados = await searchClientsModel(q);
        res.json(resultados);
    } catch (error) {
        console.error("Error en searchClientController:", error);
        res.status(500).json({ error: "Error en la busqueda." });
    }
}

// Controlador para el filtrado de clientes
export const searchClientControllerByFilter = async (req, res) => {
    try {
        const estado = req.query.status;
        if (!estado) {
            return res.status(400).json({ error: "Debe proporcionar un estado de filtrado." });
        }
        const resultado = await searchClientByFilterModel(estado);
        res.json(resultado);
    } catch (error) {
        console.error("Error en el controlador de filtrado:", error);
        res.status(500).json({ error: "Error al filtrar administradores controlador." });
    }
};
