import React, { useState, useEffect } from "react";
import { getSalasLibres } from '../../../api/reserva.js';

import sala1 from "../../../assets/images/sala1.jpg";
import sala2 from "../../../assets/images/sala2.jpg";
import sala3 from "../../../assets/images/sala3.jpg";
import sala4 from "../../../assets/images/sala4.jpg";

import tipo1 from "../../../assets/tipoevento/sala6.jpg";
import tipo2 from "../../../assets/tipoevento/sala5.jpg";

import "./PasoAdicionales.css"

const LoadingSpinner = () => (
  <div className="spinner-container">
    <div className="spinner"></div>
    <p>Cargando salas disponibles...</p>
  </div>
);

const imagenesSalas = [sala1, sala2, sala3, sala4];
const tipoImagenes = [tipo1, tipo2];

function PasoAdicionales({ avanzar, retroceder, datos, actualizar, tiposEvento, salaInfo, setSalasLibresGlobal }) {
  const [showAddSala, setShowAddSala] = useState(false);
  const [showTipoModal, setShowTipoModal] = useState(false);
  const [salasDisponibles, setSalasDisponibles] = useState([]);
  const [loadingSalas, setLoadingSalas] = useState(true);
  const [errorTipoEvento, setErrorTipoEvento] = useState(false); // NUEVO

  const salaPrincipal = salaInfo?.sala?.[0];
  const salaAdicional = salasDisponibles.find(s => s.ID_SALA === parseInt(datos.salaAdicional));
  const tipoSeleccionado = tiposEvento.find(t => t.ID_TIPO_EVENTO === datos.tipoEvento);

  const calcularHoras = (inicio, fin) => {
    const [hInicio, mInicio] = inicio.split(':').map(Number);
    const [hFin, mFin] = fin.split(':').map(Number);
    const start = new Date(0, 0, 0, hInicio, mInicio);
    const end = new Date(0, 0, 0, hFin, mFin);
    const diff = end - start;
    return Math.max(diff / (1000 * 60 * 60), 0);
  };

  useEffect(() => {
    const cargarSalasLibres = async () => {
      if (!salaPrincipal || !datos.fecha || !datos.horaInicio || !datos.horaFin) return;
      setLoadingSalas(true);

      const inicioISO = new Date(`${datos.fecha}T${datos.horaInicio}:00`).toISOString();
      const finISO = new Date(`${datos.fecha}T${datos.horaFin}:00`).toISOString();

      try {
        const libres = await getSalasLibres(salaPrincipal.ID_SALA, inicioISO, finISO);
        setSalasDisponibles(libres);
        if (typeof setSalasLibresGlobal === 'function') {
          setSalasLibresGlobal(libres);
        }
      } catch (err) {
        console.error("Error al cargar salas libres:", err);
      } finally {
        setLoadingSalas(false);
      }
    };

    cargarSalasLibres();
  }, [salaPrincipal, datos.fecha, datos.horaInicio, datos.horaFin]);

  useEffect(() => {
    if (!salaPrincipal) return;

    const horas = calcularHoras(datos.horaInicio, datos.horaFin);
    const precioBase = salaPrincipal.PRECIO_BASE_HORA * horas;

    actualizar(prev => {
      const salaExtra = salasDisponibles.find(s => s.ID_SALA === parseInt(prev.salaAdicional));
      const precioAdicional = salaExtra ? salaExtra.PRECIO_BASE_HORA * horas : 0;

      return {
        ...prev,
        precioSalas: precioBase + precioAdicional
      };
    });
  }, [salaPrincipal, datos.horaInicio, datos.horaFin, datos.salaAdicional, salasDisponibles]);

  const seleccionarSalaAdicional = (salaId) => {
    const sala = salasDisponibles.find(s => s.ID_SALA === salaId);
    if (!sala) return;

    const horas = calcularHoras(datos.horaInicio, datos.horaFin);
    const precio = sala.PRECIO_BASE_HORA * horas;

    actualizar({
      salaAdicional: salaId,
      salasSeleccionadas: [...datos.salasSeleccionadas, salaId],
      salasSeleccionadasNombres: [...datos.salasSeleccionadasNombres, sala.NOMBRE],
      precioSalas: datos.precioSalas + precio
    });

    setShowAddSala(false);
  };

  const eliminarSalaAdicional = () => {
    const sala = salasDisponibles.find(s => s.ID_SALA === parseInt(datos.salaAdicional));
    if (!sala) return;

    const horas = calcularHoras(datos.horaInicio, datos.horaFin);
    const precio = sala.PRECIO_BASE_HORA * horas;

    const index = datos.salasSeleccionadas.findIndex(id => id === sala.ID_SALA);

    actualizar({
      salaAdicional: '',
      salasSeleccionadas: datos.salasSeleccionadas.filter(id => id !== sala.ID_SALA),
      salasSeleccionadasNombres: datos.salasSeleccionadasNombres.filter((_, i) => i !== index),
      precioSalas: datos.precioSalas - precio
    });
  };

  const seleccionarTipoEvento = (tipoId) => {
    actualizar({ tipoEvento: tipoId, idTipoEvento: tipoId });
    setErrorTipoEvento(false); // Quitar error si se selecciona
    setShowTipoModal(false);
  };

  return (
    <div className="paso-adicionales">
      <h4>Tipo de Evento Seleccionado:</h4>
      <div className={`item-list ${errorTipoEvento ? "error-borde" : ""}`}>
        {tipoSeleccionado ? (
          <div className="item-card">
            <img
              src={tipoImagenes[datos.tipoEvento % tipoImagenes.length]}
              alt="Tipo de evento"
            />
            <p className="item-name">{tipoSeleccionado.NOMBRE}</p>
            <button className="btn-eliminar" onClick={() => actualizar({ tipoEvento: "" })}>
              Eliminar
            </button>
          </div>
        ) : (
          <p>No has seleccionado ningún tipo de evento aún.</p>
        )}
      </div>
      {errorTipoEvento && (
        <p className="error-mensaje" style={{ color: "red", marginTop: "8px" }}>
          Debes seleccionar un tipo de evento antes de continuar.
        </p>
      )}

      {!tipoSeleccionado && (
        <div className="add-more-section">
          Selecciona un tipo de evento
          <button className="btn-add-circular" onClick={() => setShowTipoModal(true)}>
            +
          </button>
        </div>
      )}

      {showTipoModal && (
        <div className="modal-sv">
          <div className="modal-content-sv">
            <div className="modal-header-sv">
              <h5>Selecciona un tipo de evento</h5>
              <button className="modal-close-btn-sv" onClick={() => setShowTipoModal(false)}>&times;</button>
            </div>
            <div className="modal-scroll-sv">
              {tiposEvento.map(tipo => (
                <div key={tipo.ID_TIPO_EVENTO} className="modal-option-sv" onClick={() => seleccionarTipoEvento(tipo.ID_TIPO_EVENTO)}>
                  + {tipo.NOMBRE}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <h4>Sala Adicional:</h4>

      {loadingSalas ? (
        <LoadingSpinner />
      ) : (
        <>
          <div className="item-list">
            {salaAdicional ? (
              <div className="item-card">
                <img
                  src={imagenesSalas[parseInt(datos.salaAdicional) % imagenesSalas.length]}
                  alt="Sala adicional"
                />
                <p className="item-name">{salaAdicional.NOMBRE}</p>
                <button className="btn-eliminar" onClick={eliminarSalaAdicional}>
                  Eliminar
                </button>
              </div>
            ) : (
              <p>No has agregado ninguna sala adicional.</p>
            )}
          </div>

          {!salaAdicional && (
            <div className="add-more-section">
              Agrega una sala adicional
              <button className="btn-add-circular" onClick={() => setShowAddSala(true)}>
                +
              </button>
            </div>
          )}
        </>
      )}

      {showAddSala && (
        <div className="modal-sv">
          <div className="modal-content-sv">
            <div className="modal-header-sv">
              <h5>Selecciona una sala adicional</h5>
              <button className="modal-close-btn-sv" onClick={() => setShowAddSala(false)}>&times;</button>
            </div>
            <div className="modal-scroll-sv">
              {salasDisponibles
                .filter(s => s.ID_SALA !== salaPrincipal?.ID_SALA)
                .map(sala => (
                  <div key={sala.ID_SALA} className="modal-option-sv" onClick={() => seleccionarSalaAdicional(sala.ID_SALA)}>
                    + {sala.NOMBRE}
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      <div className="nav-buttons">
        <button onClick={retroceder}>Anterior</button>
        <button
          onClick={() => {
            if (!datos.tipoEvento) {
              setErrorTipoEvento(true);
            } else {
              setErrorTipoEvento(false);
              avanzar();
            }
          }}
        >
          Siguiente
        </button>
      </div>
    </div>
  );
}

export default PasoAdicionales;
