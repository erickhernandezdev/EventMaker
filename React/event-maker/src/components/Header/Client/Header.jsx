import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import "./Header.css";
import logo from "../../../assets/imgs/em01.png";

const ClientHeader = () => {
  return (
    <Navbar id="header" expand="lg" fixed="top" bg="white" className="py-2 shadow-sm client-header">
      <Container>
        <Navbar.Brand href="#">
          <img
            src={logo}
            className="logo"
            alt="Event Maker Logo"
            style={{ height: "40px" }}
          />
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
          <Nav>
            <Nav.Link href="#">Salas</Nav.Link>
            <Nav.Link href="#">Carrito</Nav.Link>
            <Nav.Link href="#">Contacto</Nav.Link>
            <Nav.Link href="#">Sobre Nosotros</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default ClientHeader;
