import { Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage/Homepage"; {/* home */}
import Admin from "./pages/Admin/Admin/Admin"; {/* admin */}
import ASalas from "./pages/Admin/ASalas/ASalas";
import AdminLayout from "./components/Layout/AdminLayout";
import PublicLayout from "./components/Layout/PublicLayout";

function App() {
  return (
    <Routes>
      {/* Cliente */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Homepage />} />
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