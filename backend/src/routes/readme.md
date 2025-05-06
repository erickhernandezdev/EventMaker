# routes/

Define los endpoints HTTP de la API y los asocia con los controladores.

## Archivo sugerido:

**`userRoutes.js`**

```js
import express from "express";
import { getUserById } from "../controllers/userController.js";

const router = express.Router();

router.get("/users/:id", getUserById);

export default router;
```

Este archivo debe ser importado en `index.js` para registrar la ruta.

```js
// index.js (extracto)
import userRoutes from "./routes/userRoutes.js";
app.use("/api", userRoutes);
```

## Uso de los `middleware`
Al momento de definir la ruta, se deben utilizar los `middleware` adecuados. El siguiente archivo muestra un ejemplo de cómo utilizar el `middleware` encargado de verificar que `JWT` es válido:
```js
import { authenticateJWT } from "../middleware/authenticationJWT.js";

routerProfile.get("/profile", authenticateJWT, getProfile);
export default routerProfile;
```

En algunos casos es necesario usar varios `middleware`. Por ejemplo, para verificar que `JWT` es válido y que el usuario cuenta con el rol de usuario adecuado: 
```js
import { authenticateJWT } from "../middleware/authenticationJWT.js";
import { authenticateClient } from "../middleware/authenticationRole.js";

routerProfile.get("/profile", authenticateJWT, authenticateClient, getProfile);
export default routerProfile;
```

