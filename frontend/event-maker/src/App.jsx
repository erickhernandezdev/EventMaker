import { Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage/Homepage"; {/* home */ }
import Admin from "./pages/Admin/Admin/Admin"; {/* admin */ }
import ASalas from "./pages/Admin/ASalas/ASalas";
import AdminLayout from "./components/Layout/AdminLayout";
import PublicLayout from "./components/Layout/PublicLayout";
import Registro from "./pages/Authentication/Register"
import Login from "./components/Login/LoginComponent";
import Profile from "./components/Profile/Profile";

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

      {/* Admin */}
      <Route element={<AdminLayout />}>
        <Route path="/Admin" element={<Admin />} />
        <Route path="/Admin/Salas" element={<ASalas />} />
      </Route>
    </Routes>
  );
}

export default App;