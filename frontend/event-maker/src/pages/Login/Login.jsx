import React from "react";

import "./Login.css";
import "../../assets/global.css"
import LoginComponent from "../../components/Login/LoginComponent";

function Login() {
  return (
    <main className="login-main">
      {/* poner Slider, AboutUs, etc */}
      <LoginComponent />
    </main>
  );
}

export default Login;
