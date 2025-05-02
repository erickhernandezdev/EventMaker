import { Outlet } from "react-router-dom";
import AdminNavbar from "../Header/Admin/Header";
import AdminFooter from "../Footer/Admin/Footer";

import "./AdminLayout.css";

function AdminLayout() {
  return (
    <div className="layout-container-admin">
      <AdminNavbar />
      <main className="layout-main-admin">
        <Outlet /> {/* Renderiza rutas hijas (/Admin, /Admin/Salas) */}
      </main>
      <AdminFooter />
    </div>
  );
}

export default AdminLayout;
