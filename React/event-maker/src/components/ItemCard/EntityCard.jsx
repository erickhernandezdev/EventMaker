import React from "react";
import { Button } from "react-bootstrap";
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import ImageSlider from "../ImageSlider/ImageSlider.jsx";

import "./EntityCard.css";

const EntityCard = ({ entity, type = "default"}) => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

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
         {(type === "salas") && (
          <>
            <Button className="btn-view" onClick={handleShow}> Ver </Button>
          </>
        )}

        <button className="btn-edit" disabled>
          Editar
        </button>

        <button className="btn-delete" disabled>
          Eliminar
        </button>
      </div>

      <Modal
        show={show}
        dialogClassName="modal-90w"
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton> </Modal.Header>
        <Modal.Body>
          <div className="container">
            <Modal.Title style={ {fontWeight: "bolder", paddingBottom: 8}}> {entity.name} </Modal.Title>
              {(type === "salas") && (
                <>
                  <div className="title"> Nombre Sala </div>
                  <div className="text"> {entity.name} </div>
      
                  <div className="title"> Descripcion </div>
                  <div className="text"> {entity.description} </div>
      
                  <div className="title"> Capacidad </div>
                  <div className="text"> {entity.capacity} personas. </div>

                  <div className="title"> Imagenes </div>

                  <ImageSlider images={entity.images}/>
                </>
              )}
          </div>
        </Modal.Body>
      </Modal>
    </div>


  );
};

export default EntityCard;
