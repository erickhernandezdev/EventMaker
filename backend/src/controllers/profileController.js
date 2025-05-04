export async function getProfile(req, res) {
    try {
        console.log("Hello world")

        return
    } catch (error) {
        res.status(500).json({ error: "Error del servidor", message: error.message });
    }
}
