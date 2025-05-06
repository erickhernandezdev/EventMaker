import React from "react";
import "./EntityCardPrueba.css";

const EntityCardPrueba = ({ entity, type = "default" }) => {
  return (
    <div className="entity-item">
      <div className="entity-photo">
        <img src={entity.photo} alt={entity.name} />
      </div>

      <div className="entity-info">
        <h3 className="entity-name">{entity.name}</h3>

        {/* Mostrar ID y email solo para administradores o clientes */}
        {(type === "administradores" || type === "clientes") && (
          <>
            <p className="entity-id">{entity.id}</p>
            <p className="entity-email">{entity.email}</p>
          </>
        )}
      </div>

      <div className="entity-actions">
        <button className="btn-edit" disabled>
          Editar
        </button>
        <button className="btn-delete" disabled>
          Eliminar
        </button>
      </div>
    </div>
  );
};

export default EntityCardPrueba;
