import React from "react";
import { Navbar, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./Header.css";
import logo from "../../../assets/imgs/em01.png";
import { useAuth } from "../../../context/AuthContext";

const Header = () => {
  const { isAuthenticated, auth } = useAuth();
  const role = auth?.role;

  const getLogoLink = () => {
    if (role === "A") return "/admin";
    if (role === "S") return "/superuser";
    if (role === "C") return "/";
    if (!isAuthenticated) return "/";
  };

  return (
    <Navbar expand="lg" fixed="top" bg="white" className="py-2 shadow-sm">
      <Container>
        <Navbar.Brand as={Link}>
          <Link to={getLogoLink()}>
            <img
              src={logo}
              className="logo"
              alt="Event Maker Logo"
              style={{ height: "40px" }}
            />
          </Link>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
          <div className="d-flex gap-3">
            {!isAuthenticated && (
              <>
                <Link to="/salas" className="nav-link">
                  Salas
                </Link>
                <Link to="/carrito" className="nav-link">
                  Carrito
                </Link>
                <Link to="/contacto" className="nav-link">
                  Contacto
                </Link>
                <Link to="/login" className="nav-link">
                  Acceder
                </Link>
              </>
            )}

            {isAuthenticated && role == "C" && (
              <>
                <Link to="/salas" className="nav-link">
                  Salas
                </Link>
                <Link to="/carrito" className="nav-link">
                  Carrito
                </Link>
                <Link to="/contacto" className="nav-link">
                  Contacto
                </Link>
                <Link to="/profile" className="nav-link">
                  Cuenta
                </Link>
              </>
            )}

            {isAuthenticated && role == "A" && (
              <>
                <Link to="/admin" className="nav-link">
                  Panel de Administración
                </Link>
                <Link to="/profile" className="nav-link">
                  Cuenta
                </Link>
              </>
            )}

            {isAuthenticated && role == "S" && (
              <>
                <Link to="/superuser" className="nav-link">
                  Panel de Superusuario
                </Link>
                <Link to="/profile" className="nav-link">
                  Cuenta
                </Link>
              </>
            )}
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
