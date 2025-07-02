import React from "react";
import "./EntityCard.css";

const EntityCard = ({ entity, type = "default", onView, onEdit, onDelete }) => {
  return (
    <div className="entity-item">
      {entity.photo && (
        <div className="entity-photo">
          <img src={entity.photo} alt={entity.name} />
        </div>
      )}

      <div className="entity-info">
        <h3 className="entity-name">{entity.name}</h3>

        {/* Mostrar ID y email solo para administradores o clientes */}
        {(type === "administradores" || type === "clientes") && (
          <>
            <p className="entity-id">{entity.id}</p>
            <p className="entity-email">{entity.email}</p>
          </>
        )}
        {/* Mostrar marca y modelo si es de tipo `modeloEquipo` */}
        {(type === "modelosEquipo") && (
          <>
            <p className="entity-email">{"Marca: " + entity.brand}</p>
            <p className="entity-email">{"Modelo: " + entity.modele}</p>
          </>
        )}
        {(type === "reservaClientes") && (
          <>
            <p className="entity-email">{"Cliente: " + entity.nameUser + " " + entity.lastNameUser}</p>
            <p className="entity-email">{"Correo electrónico: " + entity.email}</p>
            <p className="entity-email">{"Horario: " + entity.date + " de " + entity.startTime + " a " + entity.endTime}</p>
          </>
        )}
      </div>

      <div className="entity-actions">
        <button className="btn-view" onClick={onView}>
          Ver
        </button>
        {type !== "reservaClientes" && (
          <>
            <button className="btn-edit" onClick={onEdit}>
              Editar
            </button>
          </>
        )}
        <button className="btn-delete" onClick={onDelete}>
          Eliminar
        </button>
      </div>
    </div>
  );
};

export default EntityCard;
