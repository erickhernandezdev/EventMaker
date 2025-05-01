import { Outlet } from "react-router-dom";
import ClientNavbar from "../Header/Client/Header";
import ClientFooter from "../Footer/Client/Footer";

function PublicLayout() {
  return (
    <div className="layout-container-client">
      <ClientNavbar />
      <main className="layout-main-client">
        <Outlet /> {/* ¡Esto renderiza la Homepage */}
      </main>
      <ClientFooter />
    </div>
  );
}

export default PublicLayout;