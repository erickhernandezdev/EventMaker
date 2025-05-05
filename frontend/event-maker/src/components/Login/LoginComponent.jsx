import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
// TODO: COMPLETE THE LINK TO
import "./LoginComponent.css";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="login-container">
      <Form>
        <Form.Group className="mb-3 text-center" controlId="miCuenta">
          <Form.Label className="fw-bold fs-3">Mi Cuenta</Form.Label>
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Usuario</Form.Label>
          <Form.Control
            required
            type="email"
            placeholder="Digite su correo"
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Contraseña</Form.Label>
          <Form.Control
            required
            type="password"
            placeholder="Digite su contraseña"
          />
        </Form.Group>
        <div className="d-flex justify-content-center pt-3 pb-3">
          <Link to="/">
            <Button variant="primary" type="submit" className="w-100">
              Iniciar sesión
            </Button>
          </Link>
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
