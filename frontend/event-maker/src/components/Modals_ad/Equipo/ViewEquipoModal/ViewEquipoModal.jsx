import React, { useState, useEffect } from "react";
import Modal from "react-bootstrap/Modal";
import { Button } from "react-bootstrap";
import Loading from "../../../Loading/Loading.jsx"; // Asegúrate de importar tu componente de carga
import "./ViewEquipoModal.css";

import { getPersonaById } from "../../../../api/personasRequest";
import { getCentroById } from "../../../../api/getCentro.js";
import { getModeloById } from "../../../../api/getModelo.js";

function ViewEquipoModal({ entity, onClose }) {
  // Estado para almacenar los nombres que vamos a buscar
  const [detailedData, setDetailedData] = useState({});
  // Estado para saber si estamos cargando los datos
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Función asíncrona para buscar los detalles
    const fetchDetails = async () => {
      setIsLoading(true);

      // Creamos un array de promesas para ejecutarlas en paralelo
      const promises = {
        centro: entity.ID_CENTRO_EVENTOS ? getCentroById(entity.ID_CENTRO_EVENTOS) : Promise.resolve(null),
        persona: entity.ID_PERSONA ? getPersonaById(entity.ID_PERSONA) : Promise.resolve(null),
        modelo: entity.ID_MODELO_EQUIPO ? getModeloById(entity.ID_MODELO_EQUIPO) : Promise.resolve(null),
        //sala: entity.ID_SALA ? getSalaById(entity.ID_SALA) : Promise.resolve(null),
      };

      try {
        // Esperamos a que todas las promesas se resuelvan
        const results = await Promise.all(Object.values(promises));
        
        // Mapeamos los resultados a un objeto más fácil de usar
        const details = {
          centro: results[0] ? results[0].NOMBRE : null,
          persona: results[1] ? `${results[1].PRIMER_NOMBRE} ${results[1].PRIMER_APELLIDO}` : null,
          modelo: results[2] ? results[2].NOMBRE : null,
          //sala: results[3] ? results[3].NOMBRE : null,
        };

        setDetailedData(details);

      } catch (error) {
        console.error("Hubo un error al buscar los detalles del equipo:", error);
      } finally {
        // Termine de cargar, con o sin error
        setIsLoading(false);
      }
    };

    fetchDetails();
  }, [entity]); // Este efecto se ejecuta cada vez que la 'entity' cambia

  return (
    <Modal show onHide={onClose} backdrop="static" keyboard={false}>
      <Modal.Header closeButton>
        <Modal.Title>Detalles del Equipo</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {isLoading ? (
          <Loading />
        ) : (
          <div className="equipo-details">
            {/* Información básica */}
            <div className="detail-section">
              <h5>Información del Dispositivo</h5>
              <p><strong>Serie del Dispositivo:</strong> {entity.SERIE_DISPOSITIVO}</p>
              <p><strong>Disponible Para Servicio:</strong> {entity.PARA_SERVICIO ? "Sí" : "No"}</p>
            </div>

            {/* Relaciones con otras entidades */}
            <div className="detail-section">
              <h5>Ubicación y Asignaciones</h5>
              <p><strong>Modelo de Equipo:</strong> {detailedData.modelo ?? "No asignado"}</p>
              <p><strong>Centro de Eventos:</strong> {detailedData.centro ?? "No asignado"}</p>
              <p><strong>Persona Responsable:</strong> {detailedData.persona ?? "No asignada"}</p>
              { /*<p><strong>Sala asignada:</strong> {entity.ID_SALA ?? "No asignada"}</p>*/}
            </div>
          </div>
        )}
      </Modal.Body>
    </Modal>
  );
}

export default ViewEquipoModal;