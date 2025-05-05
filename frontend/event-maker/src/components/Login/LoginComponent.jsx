import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { postLogin } from '../../api/login.js'
// TODO: COMPLETE THE LINK TO
import "./LoginComponent.css";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  // Manejar los estados
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // Iniciar el navegador de rutas
  const navigate = useNavigate();

  // Manejar el evento que sucede cuando el usuario da click en "Iniciar sesión"
  const handleInitSesion = async (event) => {
    // Evitar recarga de la página
    event.preventDefault();
    // comunicarse con la API
    try {
      const response = await postLogin(email, password);
      console.log("Respuesta del backend:", response);
      //alert(`Usuario: ${email}\nContraseña: ${password}`);
      //TODO: borrar alert. 
      alert(response);
      // Navegar a la página principal
      navigate("/")
    } catch (error) {
      console.error("Error en login:", error);
      alert("Error en login:", error);
    }

  };

  return (
    <div className="login-container">
      <Form onSubmit={handleInitSesion}>
        <Form.Group className="mb-3 text-center" controlId="miCuenta">
          <Form.Label className="fw-bold fs-3">Mi Cuenta</Form.Label>
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Usuario</Form.Label>
          <Form.Control
            required
            type="email"
            placeholder="Digite su correo"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Contraseña</Form.Label>
          <Form.Control
            required
            type="password"
            placeholder="Digite su contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Form.Group>
        <div className="d-flex justify-content-center pt-3 pb-3">
          <Button variant="primary" type="submit" className="w-100">
            Iniciar sesión
          </Button>
        </div>
        <div className="d-flex justify-content-between mt-3 mb-3">
          <Link to="" className="smaller-letter-forget-password" >
            ¿Olvidaste la contraseña?
          </Link>
          <Link to="/registro" className="smaller-letter-register" >
            Registrarse
          </Link>
        </div>
      </Form>
    </div>
  );
}

export default Login;
