# Backend - Node.js + Express + Oracle Cloud

## Estructura del Proyecto

```
src/
│
├── config/       # Configuración del entorno y conexión a Oracle
├── controllers/  # Lógica del negocio
├── middleware/   # Para validación de JWT, etc. 
├── models/       # Consultas SQL y operaciones de BD
├── routes/       # Rutas y endpoints de API
├── utils/        # Funciones reutilizables (validaciones, etc.).
└── index.js      # Punto de entrada del servidor
```

## Flujo de ejemplo: Obtener usuario por ID

1. Se llama `GET /api/users/:id`.
2. `routes/userRoutes.js` dirige la solicitud a `controllers/userController.js`.
3. El controlador llama a `models/userModel.js` para obtener los datos desde Oracle.
4. Se devuelve la respuesta al cliente.

---
