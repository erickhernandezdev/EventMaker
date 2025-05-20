import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { postRegister } from '../../api/register.js'
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Loading from "../Loading/Loading.jsx";
import "./RegisterComponent.css";

function Register() {
  // Manejo de los estados
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [middleName, setMiddleName] = useState('');
  const [lastName1, setLastName1] = useState('');
  const [lastName2, setLastName2] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [documentId, setDocumentId] = useState('');
  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [address, setAddress] = useState('');

  // Para mostrar un simbolo de "cargando" mientras el API responde
  const [loading, setLoading] = useState(false);
  // Para mostrar el mensaje de error
  const [errorMessage, setErrorMessage] = useState('');
  // Iniciar el navegador de rutas
  const navigate = useNavigate();

  // Manejar el evento que sucede cuando el usuario da click en "Iniciar sesión"
  const handleRegister = async (event) => {
    // Evitar recarga de la página
    event.preventDefault();
    // Eliminar el mensaje de error
    setErrorMessage('');
    // activar el icono de cargando
    setLoading(true);
    // comunicarse con la API

    try {
      // autenticar el usuario usando la API
      const response = await postRegister(email, password, firstName, middleName,
        lastName1, lastName2, documentId, birthDate, phone, address);
      console.log("Nombre:" + firstName)
      console.log(response)


      // TODO: borrar alerta
      alert("Usuario registrado correctamente.");
      navigate("/login")

      // Navegar a la página principal
      // TODO: redireccionar al usuario según el rol 
    } catch (error) {
      if (error.response) {
        const status = error.response.status;
        switch (status) {
          // TODO: cambiar todas las aletas por un modal o algo por el estilo
          case 400:
            setErrorMessage("Datos con formato inválido");
            break;
          case 409:
            // Este es el caso en que el los credenciales son incorrectos
            setErrorMessage("¡Correo no disponible!");
            break;
          case 500:
            setErrorMessage("Error interno del servidor.");
            break;
          default:
            setErrorMessage("Error inesperado.");
        }
      } else {
        setErrorMessage("Error de conexión con el servidor.");
      }
    } finally {
      // desactivar el icono de cargando
      setLoading(false);
    }
  };
  return (
    <div className="register-wrapper">
      <Form onSubmit={handleRegister} style={{ border: 'none', boxShadow: 'none', background: 'transparent' }}>
        <Form.Label className="fw-bold fs-3">Registrarse</Form.Label>

        <Form.Group className="mb-3" controlId="formBasicName1">
          <Form.Label>Nombre*</Form.Label>
          <Form.Control
            required
            type="text"
            placeholder="Digite su nombre"
            value={firstName}
            onChange={(e) => {
              setFirstName(e.target.value);
              setErrorMessage('');
            }}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicName2">
          <Form.Label>Segundo nombre</Form.Label>
          <Form.Control
            type="text"
            placeholder="Digite su segundo nombre"
            value={middleName}
            onChange={(e) => {
              setMiddleName(e.target.value);
              setErrorMessage('');
            }}
          />
        </Form.Group>

        <Form.Group controlId="formLastName1">
          <Form.Label>Primer Apellido*</Form.Label>
          <Form.Control
            required
            type="text"
            placeholder="Digite su primer apellido"
            value={lastName1}
            onChange={(e) => {
              setLastName1(e.target.value);
              setErrorMessage('');
            }}
          />

        </Form.Group>

        <Form.Group controlId="formLastName2">
          <Form.Label>Segundo Apellido</Form.Label>
          <Form.Control
            type="text"
            placeholder="Digite su segundo apellido"
            value={lastName2}
            onChange={(e) => {
              setLastName2(e.target.value);
              setErrorMessage('');
            }}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formEmail">
          <Form.Label>Correo electrónico*</Form.Label>
          <Form.Control
            required
            type="email"
            placeholder="Digite su correo electrónico completo"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrorMessage('');
            }}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formPassword">
          <Form.Label>Contraseña*</Form.Label>
          <Form.Control
            required
            type="password"
            placeholder="Digite su contraseña"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setErrorMessage('');
            }}
          />

        </Form.Group>

        <Form.Group className="mb-3" controlId="formPassword">
          <Form.Label>Confirmación de Contraseña*</Form.Label>
          <Form.Control
            required
            type="password"
            placeholder="Digite su contraseña nuevamente"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              setErrorMessage('');
            }}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formId">
          <Form.Label>Documento de identidad*</Form.Label>
          <Form.Control
            required
            type="text"
            placeholder="Digite su cédula sin espacios"
            pattern="[\d]{9}"
            value={documentId}
            onChange={(e) => {
              setDocumentId(e.target.value);
              setErrorMessage('');
            }}
          />

        </Form.Group>

        <Form.Group className="mb-3" controlId="formTel">
          <Form.Label>Número telefónico*</Form.Label>
          <Form.Control
            required
            type="tel"
            pattern="[\d]{8}"
            placeholder="Ejemplo: 12345678"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setErrorMessage('');
            }}
          />

        </Form.Group>

        <Form.Group className="mb-3" controlId="formBirth">
          <Form.Label>Fecha de nacimiento*</Form.Label>
          <Form.Control
            required
            type="text"
            placeholder="dd-mm-aaaa."
            pattern="\d{2}-\d{2}-\d{4}"
            value={birthDate}
            onChange={(e) => {
              setBirthDate(e.target.value);
              setErrorMessage('');
            }}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicName">
          <Form.Label>Dirección de residencia*</Form.Label>
          <Form.Control
            required
            type="text"
            placeholder="Digite su dirección"
            value={address}
            onChange={(e) => {
              setAddress(e.target.value)
              setErrorMessage('');
            }}
          />
        </Form.Group>


        <Button variant="primary" type="submit">
          {loading ? (
            <>
              <span role="status"></span>
              Registrando...
            </>
          ) : (
            "Registrarse"
          )}
        </Button>

        {loading && <Loading />}

        {errorMessage && (
          <div className="alert alert-danger text-center p-2 mb-3 mt-3" role="alert">
            {errorMessage}
          </div>
        )}

      </Form>
    </div>
  );
}


export default Register;
