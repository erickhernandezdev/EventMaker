import { Link } from "react-router-dom";
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import "./RegisterComponent.css";

function Register() {
  return (
    <div className="register-wrapper">
      <Form style={{ border: 'none', boxShadow: 'none', background: 'transparent' }}>
        <Form.Label className="fw-bold fs-3">Registrarse</Form.Label>

        <Form.Group className="mb-3" controlId="formBasicName1">
          <Form.Label>Nombre</Form.Label>
          <Form.Control
            required
            type="text"
            placeholder="Digite su nombre"
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicName2">
          <Form.Label>Segundo nombre</Form.Label>
          <Form.Control
            type="text"
            placeholder="Digite su segundo nombre"
          />
        </Form.Group>

        <Form.Group controlId="formLastName1">
          <Form.Label>Primer Apellido</Form.Label>
          <Form.Control
            required
            type="text"
            placeholder="Digite su primer apellido"
          />
        </Form.Group>

        <Form.Group controlId="formLastName2">
          <Form.Label>Segundo Apellido</Form.Label>
          <Form.Control
            type="text"
            placeholder="Digite su segundo apellido"
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formEmail">
          <Form.Label>Correo electrónico</Form.Label>
          <Form.Control
            required
            type="email"
            placeholder="Digite su correo electrónico completo"
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formPassword">
          <Form.Label>Contraseña</Form.Label>
          <Form.Control
            required
            type="password"
            placeholder="Digite su contraseña"
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formPassword">
          <Form.Label>Confirmación de Contraseña</Form.Label>
          <Form.Control
            required
            type="password"
            placeholder="Digite su contraseña nuevamente"
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formId">
          <Form.Label>Documento de identidad</Form.Label>
          <Form.Control
            required
            type="text"
            placeholder="Digite su cédula sin espacios"
            pattern="[1-9]{9}"
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formTel">
          <Form.Label>Número telefónico</Form.Label>
          <Form.Control
            required
            type="tel"
            pattern="[0-9]{4}-[0-9]{4}"
            placeholder="Ejemplo: 1234-5678"
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBirth">
          <Form.Label>Fecha de nacimiento</Form.Label>
          <Form.Control
            required
            type="text"
            placeholder="dd/mm/aaaa."
            pattern="\d{2}/\d{2}/\d{4}"
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicName">
          <Form.Label>Dirección de residencia</Form.Label>
          <Form.Control
            required
            type="text"
            placeholder="Digite su dirección"
          />
        </Form.Group>

        <Link to="/">
          <Button variant="primary" type="submit">
            Registrarse
          </Button>
        </Link>

      </Form>
    </div>
  );
}

export default Register;
