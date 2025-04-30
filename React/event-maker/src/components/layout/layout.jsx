import Header from "../Header/Standard/Header"
import Footer from "../Footer/Footer"
import "./Layout.css"

function Layout({ children }) {
  return (
    <div className="layout-container">
      <Header />
      <main className="layout-main">{children}</main>
      <Footer />
    </div>
  )
}

export default Layout
