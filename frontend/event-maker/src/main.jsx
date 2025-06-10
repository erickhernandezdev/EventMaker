import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";

// Importar Bootstrap CSS
import "bootstrap/dist/css/bootstrap.min.css";
// Importar Bootstrap JS
import "bootstrap/dist/js/bootstrap.bundle.min.js";
// Importar Swiper CSS
import "swiper/css";
import "swiper/css/navigation";
// Importar estilos globales
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
