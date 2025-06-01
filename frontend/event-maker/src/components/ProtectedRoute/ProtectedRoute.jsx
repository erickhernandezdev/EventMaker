import { Navigate, Outlet } from "react-router-dom";


// Componente que se utiliza para determinar si un usuario tiene los credenciales necesarios
// para acceder a una ruta. Si no los tiene, ya sea porque no tiene el rol adecuado o no ha iniciado
// sesión, es redirigido a la página 'not-allowed'. La `prop` `allowedRoles` es un array con los
// roles permitidos (['A', 'C', 'S']).
const ProtectedRoute = ({ allowedRoles }) => {
    // Extraer los credenciales
    const authData = JSON.parse(localStorage.getItem("authData"));
    // Si el usuario no ha iniciado sesión, impedir el acceso
    if (!authData || !authData.role) {
        return <Navigate to="/not-allowed" replace />;
    }
    if (!allowedRoles.includes(authData.role)) {
        return <Navigate to="/not-allowed" replace />;
    }
    // Permite el acceso a la ruta protegida
    return <Outlet />;
};

export default ProtectedRoute;
