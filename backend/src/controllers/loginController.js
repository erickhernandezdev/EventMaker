import bcrypt from "bcrypt";

export async function postLogin(req, res) {
    try {
        // Borrar estos console.log
        console.log("Password: " + req.body.name)
        console.log("Name: " + req.body.password)
        const hashedPassword = await bcrypt.hash(req.body.password, 10)
        console.log("Hash + salt: " + hashedPassword)
        //const user = await getUserByIdFromDB(req.params.id);
        //res.json(user);
        res.status(200).send('<h1>login</h1>')
    } catch (error) {
        res.status(400).json({ error: "Solicitud incorrecta", details: error.message });
    }
}
