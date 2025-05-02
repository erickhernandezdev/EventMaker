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
