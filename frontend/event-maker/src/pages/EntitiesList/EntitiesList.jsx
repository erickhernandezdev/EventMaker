import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import EntityCard from "../../components/ItemCardPrueba/EntityCardPrueba";
import "./EntitiesList.css";
import adminImage1 from "../../assets/imgs/adminPlaceholder.jpeg";
import adminImage2 from "../../assets/imgs/admin2Placeholder.jpg";
import centroImage1 from "../../assets/imgs/background.jpg";
import centroImage2 from "../../assets/imgs/background0.jpg";
import { getAllCentros } from "../../api/centroEventos";
import { insertCentro } from "../../api/centroEventos";
import { deleteCentro } from "../../api/centroEventos";
import { updateCentro } from "../../api/centroEventos";

// Imágenes de los centros de eventos
const imagenesCentros = [centroImage1, centroImage2];

const EntitiesList = () => {
  // Extrae el parámetro entitie de la URL
  const { entitie } = useParams();
  // Estado para almacenar los datos de las entidades
  const [entities, setEntities] = useState([]);
  // Estado para controlar la carga de datos
  // Se inicializa en true para mostrar un mensaje de carga
  const [loading, setLoading] = useState(true);

  // Define cuántos elementos se deben mostrar por página
  const itemsPerPage = 4;
  // Estado para almacenar el número de la página actual (empieza en 1)
  const [currentPage, setCurrentPage] = useState(1);

  // A partir del propt recibido por la url, definimos la entidad
  const title = entitie
    ? entitie.charAt(0).toUpperCase() + entitie.slice(1)
    : "Entidad";

  // Carga los datos de la entidad correspondiente
  const fetchData = async () => {
    try {
      // Dependiendo de la entidad, se cargan los datos correspondientes
      if (entitie === "centros") {
        const data = await getAllCentros();
        // Si no hay datos, se establece un array vacío
        if (data.length === 0) {
          setEntities([]);
        } else {
          // Si hay datos, se asignan las imágenes a los centros
          const centrosConImagen = data
            .map((centro, index) => ({
              ...centro,
              photo: imagenesCentros[index % imagenesCentros.length],
              name: centro.NOMBRE,
            }))
            // Se ordenan los centros por ID_CENTRO_EVENTOS
            .sort((a, b) => a.ID_CENTRO_EVENTOS - b.ID_CENTRO_EVENTOS);
          setEntities(centrosConImagen);
        }
      }
    } catch (error) {
      console.error("Error al cargar entidades:", error);
    }
    setLoading(false);
  };

  // Se ejecuta la función fetchData al cargar el componente
  // y cada vez que cambia la entidad seleccionada
  useEffect(() => {
    fetchData();
  }, []);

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
        NOMBRE: "Centro de Eventos 30",
        DESCRIPCION: "Nuestro primer centro de eventos",
        ID_DISTRITO: 1,
        ID_PERSONA: 1,
      };

      const resultado = await insertCentro(nuevoCentro);
      fetchData();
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
*/
    /*
    // Código para eliminar un centro
    try {
      await deleteCentro(18);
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
      {loading ? (
        <div className="description-message">Cargando datos...</div>
      ) : entities.length === 0 ? (
        <div className="description-message">No hay {entitie} disponibles.</div>
      ) : (
        <>
          <div className="entity-list">
            {currentItems.map((item) => (
              <EntityCard
                key={item.ID_CENTRO_EVENTOS}
                entity={item}
                type={entitie}
              />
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
        </>
      )}
    </div>
  );
};

export default EntitiesList;
