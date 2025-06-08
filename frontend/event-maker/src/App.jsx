import { Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage/Homepage";
import Admin from "./pages/Admin/Admin";
import Layout from "./components/Layout/Layout";
import Registro from "./pages/Authentication/Register";
import SuperUsuario from "./pages/SuperUser/SuperUser";
import EntitiesList from "./pages/EntitiesList/EntitiesList.jsx";
import Login from "./components/Login/LoginComponent";
import Carrito from "./pages/Carrito/Carrito.jsx";
import Contacto from "./pages/Contacto/Contacto.jsx";
import Salas from "./pages/Salas/Salas.jsx";
import Profile from "./components/Profile/Profile";
import SessionExpired from "./components/SessionExpired/SessionExpired";
import NotAllowed from "./components/NotAllowed/NotAllowed";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute"

function App() {
  return (
    <Routes>
      {/* Todos los usuarios */}
      <Route element={<Layout />}>
        { /* Rutas públicas*/}
        <Route path="/" element={<Homepage />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/login" element={<Login />} />
        {/* Usuarios registrados (clientes, administradores y superusuario) */}
        <Route path="/profile" element={<Profile />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/salas" element={<Salas />} />
        {/* Otras rutas públicas */}

        {/* Rutas para administradores */}
        <Route element={<ProtectedRoute allowedRoles={["A", "S"]} />}>
          <Route path="/Admin" element={<Admin />} />
          <Route path="/admin/:entitie" element={<EntitiesList />} />
        </Route>
        {/* Rutas para el superusuario */}
        <Route element={<ProtectedRoute allowedRoles={["S"]} />}>
          <Route path="/superuser" element={<SuperUsuario />} />
          <Route path="/superuser/:entitie" element={<EntitiesList />} />
          <Route path="/superuser/:entitie" element={<EntitiesList />} />
        </Route>
        {/* Otras rutas públicas */}
      </Route>

      {/* Errores */}
      <Route path="/session-expired" element={<SessionExpired />} />
      <Route path="/not-allowed" element={<NotAllowed />} />
    </Routes>
  );
}

export default App;
