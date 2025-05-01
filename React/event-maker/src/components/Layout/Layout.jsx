import Header from "../Header/Standard/Header"
import Footer from "../Footer/Footer"
import "./Layout.css"

function Layout({ children }) {
  return (
    <div className="Layout-container">
      <Header />
      <main className="Layout-main">{children}</main>
      <Footer />
    </div>
  )
}

export default Layout
