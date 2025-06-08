import { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { postLogin } from '../../api/login.js'
import "./LoginComponent.css";
import { useNavigate, Link } from "react-router-dom";
import Loading from "../Loading/Loading.jsx";
import { useAuth } from '../../context/AuthContext.jsx';

function Login() {
  // Manejar los estados
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // Para mostrar un simbolo de "cargando" mientras el API responde
  const [loading, setLoading] = useState(false);
  // Para mostrar el mensaje de error
  const [errorMessage, setErrorMessage] = useState('');
  // Para llevar registro de si el usuario tenia la sesión iniciada cuando se cargo el componente.
  const [isLogin, setIsLogin] = useState(true);
  const {login} = useAuth();
  // Iniciar el navegador de rutas
  const navigate = useNavigate();
  // Revisar si el usuario ya inicio sesión, si es así, no renderizar el componente y redirigir al perfil
  useEffect(() => {
    const authData = JSON.parse(localStorage.getItem("authData") || "{}");
    if (authData?.role) {
      navigate("/profile");
    } else {
      setIsLogin(false);
    }
  }, [navigate]);

  if (isLogin) {
    return null;
  }

  // Manejar el evento que sucede cuando el usuario da click en "Iniciar sesión"
  const handleInitSesion = async (event) => {
    // Evitar recarga de la página
    event.preventDefault();
    // Eliminar el mensaje de error
    setErrorMessage('');
    // activar el icono de cargando
    setLoading(true);
    // comunicarse con la API
    try {
      // autenticar el usuario usando la API
      const response = await postLogin(email, password);
      const authData = {
        jwt: response.jwt,
        email: response.email,
        role: response.role,
        idUser: response.idUser
      };
      login(authData);

      // Navegar a la página principal
      // Redireccionar al usuario según el rol 
      if (response.role === 'C') {
        navigate("/")
      } else if (response.role === 'A') {
        navigate("/admin")
      } else if (response.role === 'S') {
        navigate("/superuser")
      }
    } catch (error) {
      if (error.response) {
        const status = error.response.status;
        switch (status) {
          case 400:
            // Cuando el formato de la contraseña o del correo es invalido.
            // Por seguridad, se le dice al usuario que los credenciales son incorrectos, para evitar revelar 
            // información sensible. 
            setErrorMessage("¡Correo o contraseña inválidos!");
            break;
          case 401:
            // Este es el caso en que el los credenciales son incorrectos
            setErrorMessage("¡Correo o contraseña inválidos!");
            break;
          case 403:
            setErrorMessage("El usuario se encuentra inactivo.");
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
    <div className="login-container">
      <Form onSubmit={handleInitSesion}>

        <Form.Group className="mb-3 text-center" controlId="miCuenta">
          <Form.Label className="fw-bold fs-3">Mi Cuenta</Form.Label>
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Usuario*</Form.Label>
          <Form.Control
            required
            type="email"
            placeholder="Digite su correo"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrorMessage('');
            }}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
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

        <div className="d-flex justify-content-center pt-3 pb-3">
          <Button variant="primary" type="submit" className="w-100" disabled={loading}>
            {loading ? (
              <>
                <span role="status"></span>
                Ingresando...
              </>
            ) : (
              "Iniciar sesión"
            )}
          </Button>
        </div>

        {loading && <Loading />}

        {errorMessage && (
          <div className="alert alert-danger text-center p-2 mb-3 mt-3" role="alert">
            {errorMessage}
          </div>
        )}

        <div className="d-flex justify-content-between mt-3 mb-3">
          <Link to="" className="smaller-letter-forget-password" >
            ¿Olvidaste la contraseña?
          </Link>
          <Link to="/registro" className="smaller-letter-register" >
            Registrarse
          </Link>
        </div>
      </Form >
    </div >
  );
}

export default Login;
