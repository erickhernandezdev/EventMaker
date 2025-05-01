import React from "react";

import "./Homepage.css";
import "../../assets/global.css"

import ClientHeader from '../../components/Header/Client/Header';
import ClientFooter from '../../components/Footer/Client/Footer';

function Homepage() {
  return (
    <main className="homepage-main">
      {/* poner Slider, AboutUs, etc */}
      <h1>Bienvenido a Event Maker</h1>
    </main>
  );
}

export default Homepage;