import React from 'react';

import { Link } from "react-router-dom";

import "./Register.css";
import "../../assets/global.css"
import RegisterComponent from "../../components/Register/RegisterComponent";

function Register() {
  return (
    <main className="register-main">
      {/* poner Slider, AboutUs, etc */}
      <RegisterComponent />
    </main>
  );
}

export default Register;
