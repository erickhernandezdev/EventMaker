import { Outlet } from "react-router-dom";
import AdminNavbar from "../Header/Admin/Header";
import AdminFooter from "../Footer/Admin/Footer"

function AdminLayout({ children }) {
    return (
      <div className="layout-container-admin">
        <AdminNavbar />
        <main className="layout-main-admin">{children}</main>
        <AdminFooter />
      </div>
    )
}
  
export default AdminLayout