import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import "./AHeader.css";
import logo from "../../../assets/em01.png";

const AHeader = () => {
  return (
    <header id="header">
      <Container>
        <Navbar expand="lg" fixed="top" bg="white" className="py-2 shadow-sm">
          <Container>
            <Navbar.Brand href="#">
              <img src={logo} className="logo" alt="Event Maker Logo" />
            </Navbar.Brand>
            <div class="admin-text">
              <h1>ADMIN</h1>
            </div>
            <Navbar.Toggle aria-controls="navbarNav" />
            <Navbar.Collapse id="navbarNav" className="justify-content-end">
              <Nav>
                <Nav.Link href="/admin/salas">Salas</Nav.Link>
                <Nav.Link href="#">Clientes</Nav.Link>
                <Nav.Link href="#">Eventos</Nav.Link>
                <Nav.Link href="/">Standard</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
        <div className="header-text"></div>
      </Container>
    </header>
  );
};

export default AHeader;
