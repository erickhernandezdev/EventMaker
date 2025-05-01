import { Outlet } from "react-router-dom";
import ClientNavbar from "../Header/Client/Header";
import ClientFooter from "../Footer/Client/Footer"

function PublicLayout({ children }) {
    return (
      <div className="layout-container-client">
        <ClientNavbar />
        <main className="layout-main-client">{children}</main>
        <ClientFooter />
      </div>
    )
}

export default PublicLayout