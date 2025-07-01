import React, { useState } from "react";

// Estas importaciones deberían venir de un lugar centralizado si es posible
import sala1 from "../../../assets/images/sala1.jpg";
import sala2 from "../../../assets/images/sala2.jpg";
import sala3 from "../../../assets/images/sala3.jpg";
import sala4 from "../../../assets/images/sala4.jpg";

import tipo1 from "../../../assets/tipoevento/sala6.jpg";
import tipo2 from "../../../assets/tipoevento/sala5.jpg";
import tipo3 from "../../../assets/tipoevento/fiesta.jpg";

const imagenesSalas = [sala1, sala2, sala3, sala4];
const tipoImagenes = [tipo1, tipo2, tipo3];

function PasoAdicionales({ avanzar, retroceder, datos, actualizar, tiposEvento, salasDisponibles }) {
  const [showAddSalaModal, setShowAddSalaModal] = useState(false);
  const [showTipoModal, setShowTipoModal] = useState(false);

  const seleccionarSalaAdicional = (salaId) => {
    actualizar({ salaAdicional: salaId });
    setShowAddSalaModal(false);
  };

  const seleccionarTipoEvento = (tipoId) => {
    actualizar({ tipoEvento: tipoId });
    setShowTipoModal(false);
  };

  // --- COMPONENTE MODAL REUTILIZABLE ---
  const SelectionModal = ({ title, items, onSelect, onClose, renderItem }) => (
    <div className="modal">
      <div className="modal-content">
        <div className="modal-header">
          <h5>{title}</h5>
          <button className="modal-close-btn" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-scroll">
          {items.map(item => (
            <div
              key={item.id}
              className="modal-option"
              onClick={() => onSelect(item.id)}
            >
              {renderItem(item)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="paso-adicionales">
      <h4>Tipo de Evento Seleccionado:</h4>
      <div className="item-list">
        {datos.tipoEvento ? (
          <div className="item-card">
            <img
              src={tipoImagenes[datos.tipoEvento % tipoImagenes.length]}
              alt="Tipo de evento"
            />
            <p className="item-name">
              {tiposEvento.find(t => t.ID_TIPO_EVENTO === datos.tipoEvento)?.NOMBRE || "Tipo desconocido"}
            </p>
            <button className="btn-eliminar" onClick={() => actualizar({ tipoEvento: "" })}>
              Eliminar
            </button>
          </div>
        ) : (
          <p>No has seleccionado ningún tipo de evento aún.</p>
        )}
      </div>

      {!datos.tipoEvento && (
        <div className="add-more-section">
          Selecciona un tipo de evento
          <button className="btn-add-circular" onClick={() => setShowTipoModal(true)}>
            +
          </button>
        </div>
      )}

      {showTipoModal && (
        <SelectionModal
          title="Selecciona un tipo de evento"
          items={tiposEvento.map(t => ({ id: t.ID_TIPO_EVENTO, nombre: t.NOMBRE }))}
          onSelect={seleccionarTipoEvento}
          onClose={() => setShowTipoModal(false)}
          renderItem={(item) => `+ ${item.nombre}`}
        />
      )}

      <h4 style={{ marginTop: '2.5rem' }}>Sala Adicional:</h4>
      <div className="item-list">
        {datos.salaAdicional ? (
          <div className="item-card">
            <img
              src={imagenesSalas[parseInt(datos.salaAdicional) % imagenesSalas.length]}
              alt="Sala adicional"
            />
            <p className="item-name">
              {salasDisponibles.find(s => s.ID_SALA === parseInt(datos.salaAdicional))?.NOMBRE || "Sala desconocida"}
            </p>
            <button className="btn-eliminar" onClick={() => actualizar({ salaAdicional: "" })}>
              Eliminar
            </button>
          </div>
        ) : (
          <p>No has agregado ninguna sala adicional.</p>
        )}
      </div>
      
      {!datos.salaAdicional && (
        <div className="add-more-section">
          Agrega una sala adicional
          <button className="btn-add-circular" onClick={() => setShowAddSalaModal(true)}>+</button>
        </div>
      )}

      {showAddSalaModal && (
        <SelectionModal
          title="Selecciona una sala adicional"
          items={salasDisponibles
            .filter(s => s.ID_SALA !== parseInt(datos.salasSeleccionadas[0]))
            .map(s => ({ id: s.ID_SALA, nombre: s.NOMBRE }))
          }
          onSelect={seleccionarSalaAdicional}
          onClose={() => setShowAddSalaModal(false)}
          renderItem={(item) => `+ ${item.nombre}`}
        />
      )}

      <div className="nav-buttons">
        <button onClick={retroceder}>Anterior</button>
        <button onClick={avanzar}>Siguiente</button>
      </div>
    </div>
  );
}

export default PasoAdicionales;