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

export default axiosInstance;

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