import { getCentroIdModel } from "../models/getCentroModel.js"

// get by id.
export const getCentroIdController = async (req, res) => {
  try {
    const { id } = req.params;
    const centro = await getCentroIdModel(id);
    if (centro) {
      console.log("Hay centro");
      res.json(centro);
    } else {
      res.status(404).json({ message: "Centro no encontrado" });
    }
  } catch (error) {
    res.status(500).json({ error: "Error al obtener el centro" });
  }
};