import bcrypt from "bcrypt";

export async function postRegister(req, res) {
    try {
        // Borrar estos console.log
        console.log("Name: " + req.body.name)
        console.log("Register: " + req.body.password)
        const hashedPassword = await bcrypt.hash(req.body.password, 10)
        console.log("Hash + salt: " + hashedPassword)
        //const user = await getUserByIdFromDB(req.params.id);
        //res.json(user);
        res.status(200).send('<h1>register</h1>')
    } catch (error) { // revisar cuál es el mensaje de error correcto
        res.status(400).json({ error: "Solicitud incorrecta", details: error.message });
    }
}