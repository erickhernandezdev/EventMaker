import { Outlet } from "react-router-dom";
import Header from "../Header/Client/Header";
import ClientFooter from "../Footer/Client/Footer";

import "./Layout.css";

function Layout() {
  return (
    <div className="layout-container-client">
      <Header />
      <main className="layout-main-client">
        <Outlet />
      </main>
      <ClientFooter />
    </div>
  );
}

export default Layout;