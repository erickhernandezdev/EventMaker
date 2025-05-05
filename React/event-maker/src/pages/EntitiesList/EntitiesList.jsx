import React, { useState } from "react";
import { useParams } from "react-router-dom";
import EntityCard from "../../components/ItemCard/EntityCard";
import "./EntitiesList.css";
import adminImage1 from "../../assets/imgs/adminPlaceholder.jpeg";
import adminImage2 from "../../assets/imgs/adminPlaceholder.jpeg";
import centroImage1 from "../../assets/imgs/centros.jpg";
import centroImage2 from "../../assets/imgs/Sala Placeholder 1.jpg";

const EntitiesList = () => {
   // Update entity name function
    const updateEntity = (updatedEntity) => {
    setEntity(updatedEntity);
  };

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
    salas: [
      { // SALA 1
        id: "1", name: "Sala Palacio", photo: centroImage1, 
        images: [{ img: "/images/sala2.jpg" }, { img: "/images/sala2.jpg" }, { img: "/images/sala2.jpg" },], 
        capacity: 30, 
        description: "Esta sala exclusiva cuenta con un espacio amplio; perfecto para todo tipo de ocasión. Es ideal para grandes cantidades de personas o eventos en los que se necesite mucho espacio extra. A pesar de su nombre; su costo no deja de ser razonable."
      }, 
      { // SALA 2
        id: "2", name: "Sala Urano", photo: centroImage2, 
        images: [{ img: "/images/sala3.jpg" }, { img: "/images/sala3.jpg" }, { img: "/images/sala4.jpg" },], 
        capacity: 15, 
        description: "Esta sala exclusiva cuenta con un bastante espacio; ideal para todo tipo de ocasión. Es ideal para grandes cantidades de personas o eventos en los que se necesite mucho espacio extra."
      }
    ]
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

  return (
    <div className="entity-list-container">
      <div className="entity-list-header">
        <h2>{title}</h2>
        <button className="btn-add">Agregar</button>
      </div>

      <div className="entity-list">
        {currentItems.map((item) => (
          <EntityCard key={item.id || item.name} entity={item} type={entitie} updateEntity={updateEntity} />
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
