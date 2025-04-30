import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import "./Header.css";
import logo from "../../../assets/em01.png";

const Header = () => {
  return (
    <header id="header">
      <Container>
        <Navbar expand="lg" fixed="top" bg="white" className="py-2 shadow-sm">
          <Container>
            <Navbar.Brand href="#">
              <img src={logo} className="logo" alt="Event Maker Logo" />
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="navbarNav" />
            <Navbar.Collapse id="navbarNav" className="justify-content-end">
              <Nav>
                <Nav.Link href="#">Salas</Nav.Link>
                <Nav.Link href="#">Carrito</Nav.Link>
                <Nav.Link href="#">Contacto</Nav.Link>
                <Nav.Link href="#">Sobre Nosotros</Nav.Link>
                <Nav.Link href="/admin">Admin</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
        <div className="header-text"></div>
      </Container>
    </header>
  );
};

export default Header;
