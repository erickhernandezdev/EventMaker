// Regresa el formato correcto para añadir el JWT a la solicitud en formato.  
export function addAuth(token) {
    return {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    };
}
