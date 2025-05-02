import React from "react";
import { Navbar, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./Header.css";
import logo from "../../../assets/imgs/em01.png";

const AdminHeader = () => {
  return (
    <Navbar expand="lg" fixed="top" bg="white" className="py-2 shadow-sm">
      <Container>
        <Navbar.Brand href="#">
          <Link to="/">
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
            <Link to="/admin/salas" className="nav-link">Salas</Link>
            <Link to="/Registro" className="nav-link">Carrito</Link>
            <Link to="#" className="nav-link">Contacto</Link>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AdminHeader;
