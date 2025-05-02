# models/

Define las funciones que interactúan directamente con Oracle DB mediante SQL. Los modelos son los únicos que deben contener lógica de base de datos.

## Archivo sugerido:

**`userModel.js`**

```js
import { getConnection } from "../config/database.js";

export async function getUserByIdFromDB(userId) {
  const connection = await getConnection();
  const result = await connection.execute(
    "SELECT * FROM users WHERE id = :id",
    [userId]
  );
  await connection.close();
  return result.rows[0];
}
```

Los modelos son reutilizados por los controladores para acceder a datos.
