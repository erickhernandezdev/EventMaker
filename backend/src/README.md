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