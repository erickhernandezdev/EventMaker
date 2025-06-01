// Librería Axios, que permite realizar peticiones HTTP
import axios from "axios";
import { getAuthHeader } from "./utils";

// Instancia personalizada de Axios con una configuración base
const axiosInstance = axios.create({
  // URL base para todas las solicitudes HTTP
  baseURL: "http://localhost:3000/api",
  // Encabezados que se enviarán con cada solicitud
  headers: {
    "Content-Type": "application/json",
  },
});


// Interceptor de peticiones que agrega automáticamente el JWT en el header
// Permite que toda solicitud que se realiza al API tenga los credenciales (o NULL cuando están ausentes).
axiosInstance.interceptors.request.use(
  (config) => {
    const authHeader = getAuthHeader(); // Devuelve el JWT en el formato correcto
    //funcionar header existente con el de autenticación
    config.headers = {
      ...config.headers,
      ...authHeader.headers,
    };
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor de las respuestas del API. Se utiliza para capturar los errores 498 (el JWT
// está expirado o no fue incluido en la petición) y los errores 403 (el usuario realizo una solicitud
// para la cual no tiene permisos).
axiosInstance.interceptors.response.use(
  // Si no hay error, deja pasar la respuesta
  (response) => response,
  (error) => {
    if (!error.response) {
      // Error sin respuesta del servidor, deja pasar la respuesta
      return Promise.reject(error);
    }
    // Se extrae el tipo de error
    const status = error.response.status;

    if (status === 498) {
      console.warn("Error 498: Token inválido o expirado.");
      // removemos los credenciales inválidos
      localStorage.removeItem("authData");
      // redirigimos al usuario
      window.location.href = "/session-expired";
    }

    if (status === 403) {
      console.warn("Error 403: Usuario con cuenta con los credenciales necesarios para realizar la acción.");
      // redirigimos al usuario
      window.location.href = "/not-allowed";
    }

    // Si no es 498 ni 403, se deja pasar el error
    return Promise.reject(error);
  }
);

export default axiosInstance;