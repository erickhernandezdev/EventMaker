import { Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage/Homepage";
import Admin from "./pages/Admin/Admin/Admin";
import ASalas from "./pages/Admin/ASalas/ASalas";
import AdminLayout from "./components/layout/AdminLayout";
import PublicLayout from "./components/layout/PublicLayout";
import Registro from "./pages/Authentication/Register";
import SuperUsuario from "./pages/SuperUser/SuperUser";

function App() {
  return (
    <Routes>
      {/* Cliente */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Homepage />} />
        <Route path="/Registro" element={<Registro />} />
        {/* Otras rutas públicas */}
      </Route>

      {/* Admin / Superusuario */}
      <Route element={<AdminLayout />}>
        <Route path="/Admin" element={<Admin />} />
        <Route path="/Admin/Salas" element={<ASalas />} />
        <Route path="/Superuser" element={<SuperUsuario />} />
      </Route>
    </Routes>
  );
}

export default App;
