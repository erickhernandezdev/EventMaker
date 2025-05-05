import React, { useState } from "react";
import { useParams } from "react-router-dom";
import EntityCard from "../../components/ItemCard/EntityCard";
import "./EntitiesList.css";
import adminImage1 from "../../assets/imgs/adminPlaceholder.jpeg";
import adminImage2 from "../../assets/imgs/admin2Placeholder.jpg";
import centroImage1 from "../../assets/imgs/background.jpg";
import centroImage2 from "../../assets/imgs/background0.jpg";
import { insertCentro } from "../../api/centroEventos";
import { deleteCentro } from "../../api/centroEventos";
import { updateCentro } from "../../api/centroEventos";

const EntitiesList = () => {
  const { entitie } = useParams();

  // Los datos son estáticos, pero realmente se
  // deben recibir de la API, esto falta por hacer
  const dataMap = {
    administradores: [
      {
        id: "109380456",
        name: "Luis Fernando Araya Solís",
        email: "luis.araya.solis@gmail.com",
        photo: adminImage1,
      },
      {
        id: "115673809",
        name: "María José Salazar Chacón",
        email: "maria.salazar@gmail.com",
        photo: adminImage2,
      },
      {
        id: "208450192",
        name: "Carlos Andrés Jiménez Vargas",
        email: "carlos.jimenez.v@gmail.com",
        photo: adminImage1,
      },
      {
        id: "217804395",
        name: "Ana Lucía Vargas Céspedes",
        email: "ana.vargas.cespedes@gmail.com",
        photo: adminImage2,
      },
    ],
    centros: [
      { name: "Centro de eventos El Roble", photo: centroImage1 },
      { name: "Centro de eventos Aurora", photo: centroImage2 },
      { name: "Centro de eventos Urano", photo: centroImage1 },
      { name: "Centro de eventos El Jardín", photo: centroImage2 },
    ],
  };

  // A partir del propt recibido por la url, definimos la entidad
  const entities = dataMap[entitie] || [];
  const title = entitie
    ? entitie.charAt(0).toUpperCase() + entitie.slice(1)
    : "Entidad";

  // Esto se tiene que revisar
  // Es un intento de la lógica para navegar
  // por las secciones de los items, pero no funciona

  // Estado para almacenar el número de la página actual (empieza en 1)
  const [currentPage, setCurrentPage] = useState(1);
  // Define cuántos elementos se deben mostrar por página
  const itemsPerPage = 4;
  // Calcula el índice del último elemento que se mostrará en la página actual
  const indexOfLast = currentPage * itemsPerPage;
  // Calcula el índice del primer elemento de la página actual
  const indexOfFirst = indexOfLast - itemsPerPage;
  // Extrae los elementos que deben mostrarse en la página actual
  const currentItems = entities.slice(indexOfFirst, indexOfLast);
  // Calcula el total de páginas dividiendo el total de elementos
  // entre los elementos por página y redondeando hacia arriba
  const totalPages = Math.ceil(entities.length / itemsPerPage);

  // Función que se ejecuta al hacer clic en el botón "Agregar"
  // Aquí se debería abrir un modal para agregar una nueva entidad
  const handleAgregarClick = async () => {
    // Codigo para crear un nuevo centro de eventos
    try {
      const nuevoCentro = {
        NOMBRE: "Centro de Eventos El Roble",
        DESCRIPCION: "Nuestro primer centro de eventos",
        ID_DISTRITO: 1,
        ID_PERSONA: 1,
      };

      const resultado = await insertCentro(nuevoCentro);
      console.log("Centro agregado:", resultado);
    } catch (error) {
      console.error("Error al agregar centro:", error);
    }

    /*
    // Código para actualizar un centro de eventos
    try {
      const idCentro = 2;

      const nuevosDatos = {
        NOMBRE: "Nombre despues de update",
        DESCRIPCION: "Descripción actualizada",
      };

      const resultado = await updateCentro(idCentro, nuevosDatos);
      console.log("Centro actualizado con éxito:", resultado);
    } catch (error) {
      console.error("Error al actualizar centro:", error);
    }

    // Código para eliminar un centro
    try {
      const idCentro = 1;

      const resultado = await deleteCentro(idCentro);
      console.log("Centro eliminado:", resultado);
    } catch (error) {
      console.error("Error al eliminar centro:", error);
    }
    */
  };

  return (
    <div className="entity-list-container">
      <div className="entity-list-header">
        <h2>{title}</h2>
        <button className="btn-add" onClick={handleAgregarClick}>
          Agregar
        </button>
      </div>

      <div className="entity-list">
        {currentItems.map((item) => (
          <EntityCard key={item.id || item.name} entity={item} type={entitie} />
        ))}
      </div>

      <div className="entity-pagination">
        <button
          className="btn-pagination"
          onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          disabled={currentPage === 1}
        >
          ← Anterior
        </button>
        <span className="pagination-info">
          Página {currentPage} de {totalPages}
        </span>
        <button
          className="btn-pagination"
          onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          Siguiente →
        </button>
      </div>
    </div>
  );
};

export default EntitiesList;
