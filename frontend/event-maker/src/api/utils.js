// Regresa el formato correcto para añadir el JWT a la solicitud en formato.  
export function addAuth(token) {
    return {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    };
}

// función que se utiliza para construir el encabezado del archivo JSON con los credenciales JWT
export function getAuthHeader() {
    const authDataString = localStorage.getItem("authData");

    try {
        if (!authDataString) throw new Error("Datos de autenticación no encontrado en `local storage`");
        // Convertir la cadena a objeto JSON
        const authData = JSON.parse(authDataString);
        const jwt = authData.jwt;
        if (!jwt) throw new Error("JWT no encontrado en en los datos de autenticación");
        // regresar el header con el jwt en el formato correcto
        return addAuth(jwt);
    } catch (error) {
        console.error("Error al obtener credenciales:", error.message);
        return addAuth("NULL");
    }
}