import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Admin.css";
import logoImage from "../../assets/imgs/EMWhiteLogo.png";
import EntitiesList from "../EntitiesList/EntitiesList";
import { useEffect } from "react";
import { useAuth } from "../../context/AuthContext";

export default function Admin() {
  const { auth } = useAuth();
  const role = auth?.role;

  useEffect(() => {
    document.body.classList.add("admin-layout");
    return () => {
      document.body.classList.remove("admin-layout");
    };
  }, []);

  const superuserOptions = [
    { name: "Centros", key: "centros" },
    { name: "Administradores", key: "administradores" },
  ];

  const options = [
    { name: "Salas", key: "salas" },
    { name: "Clientes", key: "clientes" },
    { name: "Tipos Servicio", key: "tiposServicios" },
    { name: "Servicios Adicionales", key: "servicios" },
    { name: "Equipo", key: "equipo" },
    { name: "Tipos Equipos", key: "tipoEquipo" },
    { name: "Modelos Equipos", key: "modelosEquipo" },
    { name: "Reserva de clientes", key: "reservaClientes" },
    { name: "Tipos de eventos", key: "tiposEventos" }
  ];

  const initialOption = role === "S" ? superuserOptions[0].key : options[0].key;
  const [selectedOption, setSelectedOption] = useState(initialOption);
  const allOptions = [...superuserOptions, ...options];

  return (
    <div className="admin-dashboard-container">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-logo">
          <img src={logoImage} alt="Event Maker logo" />
        </div>
        <ul className="admin-sidebar-list">
          {role == "S" && (
            <>
              {superuserOptions.map((option) => (
                <li
                  key={option.key}
                  className={selectedOption === option.key ? "active" : ""}
                  onClick={() => setSelectedOption(option.key)}
                >
                  {option.name}
                </li>
              ))}
            </>
          )}
          {options.map((option) => (
            <li
              key={option.key}
              className={selectedOption === option.key ? "active" : ""}
              onClick={() => setSelectedOption(option.key)}
            >
              {option.name}
            </li>
          ))}
          <li>
            <Link to="/profile" className="nav-link">
              Cuenta
            </Link>
          </li>
        </ul>
      </aside>

      <main className="admin-content-area">
        <EntitiesList
          entitie={selectedOption}
          title={allOptions.find((c) => c.key === selectedOption).name}
        />
      </main>
    </div>
  );
}
