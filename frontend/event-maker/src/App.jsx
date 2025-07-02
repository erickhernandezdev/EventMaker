import { Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage/Homepage";
import AdminPanel from "./pages/Admin/Admin";
import Layout from "./components/Layout/Layout";
import Registro from "./pages/Authentication/Register";
import Login from "./components/Login/LoginComponent";
import Carrito from "./pages/Carrito/Carrito.jsx";
import Contacto from "./pages/Contacto/Contacto.jsx";
import Salas from "./pages/Salas/Salas.jsx";
import Profile from "./components/Profile/Profile";
import SessionExpired from "./components/SessionExpired/SessionExpired";
import NotAllowed from "./components/NotAllowed/NotAllowed";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import SalaPage from "./pages/Salas/Sala.jsx";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(
  "pk_test_51RfpsXE22JnUmfLdhd26fuZtQWSplQPMEH5I0S6OKxv1exdPfiU0PBG0MNAihtewlpg1HRXbLqcKWxE4zuWexwvH00V6t3Dv9G"
);

function App() {
  return (
    <Elements stripe={stripePromise}>
      <Routes>
        <Route element={<Layout />}>
          {/* Rutas públicas*/}
          <Route path="/" element={<Homepage />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />
          {/* Rutas exclusivas de clientes*/}
          <Route element={<ProtectedRoute allowedRoles={["C"]} />}>
            <Route path="/carrito" element={<Carrito />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/salas" element={<Salas />} />
            <Route path="/salas/:idSala" element={<SalaPage />} />
          </Route>
        </Route>

        {/* Rutas exclusivas de administradores */}
        <Route element={<ProtectedRoute allowedRoles={["A"]} />}>
          <Route path="/admin" element={<AdminPanel />} />
        </Route>

        {/* Rutas exclusivas del superusuario */}
        <Route element={<ProtectedRoute allowedRoles={["S"]} />}>
          <Route path="/superuser" element={<AdminPanel />} />
        </Route>

        {/* Errores */}
        <Route path="/session-expired" element={<SessionExpired />} />
        <Route path="/not-allowed" element={<NotAllowed />} />
      </Routes>
    </Elements>
  );
}

export default App;
