import React from "react";
import ViewModal from "../Modals/ModalView/ModalView.jsx";
import EditModal from "../Modals/ModalEdit/ModalEdit.jsx";
import DeleteModal from "../Modals/ModalDelete/ModalDelete.jsx";
import "./EntityCard.css";

const EntityCard = ({ entity, type = "default", updateEntity}) => {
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
         {/* Mostrar boton de visualizacion solo para salas */}
         {(type === "salas") && ( <ViewModal entity={entity} type={type}/>)}

        <EditModal entity={entity} updateEntity={updateEntity} />
        <DeleteModal entity={entity} type={type}/>
      </div>

     
    </div>


  );
};

export default EntityCard;
