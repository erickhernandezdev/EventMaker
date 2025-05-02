import React from "react";

import "./Homepage.css";
import "../../assets/global.css"
import backgroundImage from '../../assets/imgs/background.jpg';
import Welcome_img from "../../components/Welcome_image/Welcome_image";
import WelcomeText from "../../components/Welcome/Welcome_text";

function Homepage() {
  return (
    <main className="homepage-main">
      {/* poner Slider, AboutUs, etc */}
      <Welcome_img backgroundImage={backgroundImage} />
      <WelcomeText />
      <h1>end</h1>
    </main>
  );
}

export default Homepage;