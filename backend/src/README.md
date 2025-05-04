# Realizar consultas a la API utilizando `REST Client`
1) Instalar librería `REST Client` en `VS Code`.
2) Escribir consultas `HTTP` separadas por `###`. Debe seguir el siguiente formato:

    ```
    ### Usuarios correctos
    POST http://localhost:3001/login
    Content-Type: application/json
    
    {
    "name": "username01@gmail.com",
    "password": "Password014$"
    }
    ```
3) Seleccionar la opción `Send Request`.

# Generar el `secreto` para JWT
1) En el archivo `env`, agregar la siguiente opción:
    ```
    ACCESS_TOKEN_SECRET=...
    REFRESH_TOKEN_SECRET=...
    ```
2) Para cada una de las opciones anteriores, generar un `secreto` con los siguientes comandos:
    ```
    node
    require('crypto').randomBytes(64).toString('hex')
    ```

3) Pegar los `secretos` resultantes (sin las comillas simples) en el `.env`.
