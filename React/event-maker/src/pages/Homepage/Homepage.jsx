import React from "react";

import "./Homepage.css";
import "../../assets/global.css"
import backgroundImage from '../../assets/imgs/background.jpg';
import Welcome_img from "../../components/Welcome_image/Welcome_image.jsx";
import WelcomeText from "../../components/Welcome/Welcome_text";
import AboutUs from "../../components/About_us/About_us";
import Commodities from "../../components/Commodities/Commodities";
import Services from "../../components/Services/Services";
import RoomsSlider from "../../components/Room_slider/Room_slider";

function Homepage() {
  return (
    <main className="homepage-main">
      {/* poner Slider, AboutUs, etc */}
      <Welcome_img backgroundImage={backgroundImage} />
      <WelcomeText />
      <RoomsSlider />
      <AboutUs />
      <Commodities />
      <Services />
      <h1>end</h1>
    </main>
  );
}

export default Homepage;