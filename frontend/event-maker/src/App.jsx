import { Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage/Homepage";
import Admin from "./pages/Admin/Admin";
import AdminLayout from "./components/Layout/AdminLayout";
import PublicLayout from "./components/Layout/PublicLayout";
import Registro from "./pages/Authentication/Register";
import SuperUsuario from "./pages/SuperUser/SuperUser";
import EntitiesList from "./pages/EntitiesList/EntitiesList.jsx";
import Login from "./components/Login/LoginComponent";
import Profile from "./components/Profile/Profile";
import SessionExpired from "./components/SessionExpired/SessionExpired";
import NotAllowed from "./components/NotAllowed/NotAllowed";

function App() {
  return (
    <Routes>
      {/* Cliente */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Homepage />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        {/* Otras rutas públicas */}
      </Route>

      {/* Admin / Superusuario */}
      <Route element={<AdminLayout />}>
        <Route path="/Admin" element={<Admin />} />
        <Route path="/superuser" element={<SuperUsuario />} />
        {/* Rutas con el propt para recibirlo en el componente */}
        <Route path="/admin/:entitie" element={<EntitiesList />} />
        <Route path="/superuser/:entitie" element={<EntitiesList />} />
        <Route path="/superuser/:entitie" element={<EntitiesList />} />
        <Route path="/login" element={<Login />} />
        {/* Otras rutas públicas */}
      </Route>

      {/* Errores */}
      <Route path="/session-expired" element={<SessionExpired />} />
      <Route path="/not-allowed" element={<NotAllowed />} />
    </Routes>
  );
}

export default App;
