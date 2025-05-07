// Símbolo "cargando", se puede usar en momentos donde la API dure en responder.
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Loading = () => (
    <div className="text-center my-3">
        <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando...</span>
        </div>
    </div>
);

export default Loading;
