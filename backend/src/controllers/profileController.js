import { getUserById } from "../models/profileModel.js";

export async function getProfile(req, res) {
    try {
        const userInformation = await getUserById({ idUser: req.user.idUser })
        res.status(200).json({ profile: userInformation })
    } catch (error) {
        res.status(500).json({ error: "Error del servidor", message: error.message });
    }
}
