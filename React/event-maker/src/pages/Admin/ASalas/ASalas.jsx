import React from "react";
import Button from 'react-bootstrap/Button';
import Card from '../../../components/Card/Card.jsx'

import "./ASalas.css";
import "../../../assets/global.css"

function ASalas() {
  return (
    <main className="asalaspage-main">
      <h1>MIS SALAS</h1>
      <Button href="#"> Agregar Salas </Button>

      <Card />
    </main>

    
  );
}

export default ASalas;
