import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import Form from 'react-bootstrap/Form';
import { FaExclamationCircle } from 'react-icons/fa';
import Loading from "../Loading/Loading.jsx";
import "../Login/LoginComponent.css";

function SessionExpired() {
    // Iniciar el navegador de rutas
    const navigate = useNavigate();

    useEffect(() => {
        // redirigir al login después de 5s
        setTimeout(() => {
            navigate("/login");
        }, 5000);
    }, [navigate]);

    return (
        <div className="login-container">
            <Form className>
                <Form.Group className="mb-2 p-0 text-center">
                    <div className="mb-3">
                        <FaExclamationCircle size={52} color="#ffc107" />
                    </div>
                    <Form.Label className="fw-bold fs-3 mb-3">Sesión expirada</Form.Label>
                    <div className="mb-5">
                        Serás redirigido al inicio de sesión.
                    </div>
                    {<Loading />}
                </Form.Group>
            </Form>
        </div >
    );
}

export default SessionExpired;
