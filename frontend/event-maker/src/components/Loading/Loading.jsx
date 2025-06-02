// Símbolo "cargando", se puede usar en momentos donde la API dura en responder.
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Loading = ({ visible = true }) => {
    if (!visible) return null;
    return (
        <div className="text-center my-3">
            <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Cargando...</span>
            </div>
        </div>
    );
};

export default Loading;