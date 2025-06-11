import { getModeloIdModel } from "../models/getModeloModel.js"

// get by id.
export const getModeloIdController = async (req, res) => {
  try {
    const { id } = req.params;
    const modelo = await getModeloIdModel(id);
    if (modelo) {
      console.log("Hay modelo");
      res.json(modelo);
    } else {
      res.status(404).json({ message: "Centro no encontrado" });
    }
  } catch (error) {
    res.status(500).json({ error: "Error al obtener el modelo" });
  }
};