import { Outlet } from "react-router-dom";
import ClientNavbar from "../Header/Client/Header";
import ClientFooter from "../Footer/Client/Footer";

import "./PublicLayout.css";

function PublicLayout() {
  return (
    <div className="layout-container-client">
      <ClientNavbar />
      <main className="layout-main-client">
        <Outlet />
      </main>
      <ClientFooter />
    </div>
  );
}

export default PublicLayout;