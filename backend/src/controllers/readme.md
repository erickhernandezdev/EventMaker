# controllers/

Define la lógica de cómo debe responder el servidor a una solicitud.

## Archivo de ejemplo:

**`userController.js`**

```js
import { getUserByIdFromDB } from "../models/userModel.js";

export async function getUserById(req, res) {
  try {
    const user = await getUserByIdFromDB(req.params.id);
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener el usuario" });
  }
}
```

El controlador no debe contener lógica de base de datos directamente, sino delegarla al modelo.
