import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import EntityCard from "../../components/ItemCard/EntityCard";
import "./EntitiesList.css";
import adminImage1 from "../../assets/imgs/adminPlaceholder.jpeg";
import adminImage2 from "../../assets/imgs/admin2Placeholder.jpg";
import centroImage1 from "../../assets/imgs/background.jpg";
import centroImage2 from "../../assets/imgs/background0.jpg";
import SalaImage1 from "../../assets/imgs/sala1.jpg";
import SalaImage2 from "../../assets/imgs/sala2.jpg";
import Loading from "../../components/Loading/Loading.jsx";
import ToastMessage from "../../components/ToastMessage/ToastMessage.jsx";

// Imports Centros
import { getAllCentros } from "../../api/centroEventos";
import { insertCentro } from "../../api/centroEventos";
import { deleteCentro } from "../../api/centroEventos";
import { updateCentro } from "../../api/centroEventos";

// Imports Admin
import { getAllAdmins } from "../../api/administradores.js";
import { insertAdmin } from "../../api/administradores.js";
import { deleteAdmin } from "../../api/administradores.js";
import { updateAdmin } from "../../api/administradores.js";

// Imports Salas
import { getAllSalas } from "../../api/salas";
import { insertSala } from "../../api/salas";
import { deleteSala } from "../../api/salas";
import { updateSala } from "../../api/salas";

// Imports Tipos de Servicios
import { getAllTiposServicios } from "../../api/tiposServicios";
import { insertTiposServicios } from "../../api/tiposServicios";
import { deleteTiposServicios } from "../../api/tiposServicios";
import { updateTiposServicios } from "../../api/tiposServicios";

// Import centro modals
import EditCentroModal from "../../components/Modals_su/EditCentroModal/editCentroModal";
import DeleteCentroModal from "../../components/Modals_su/DeleteCentroModal/deleteCentroModal";
import Add_modal from "../../components/Modals_su/AddCentroModal/add_modal.jsx";
import ViewModal from "../../components/Modals_su/view_modal/view_modal";

// Import admin modals
import EditAdminModal from "../../components/Modals_su/EditAdminModal/editAdminModal.jsx";
import DeleteAdminModal from "../../components/Modals_su/DeleteAdminModal/deleteAdminModal.jsx";
import ViewAdminModal from "../../components/Modals_su/ViewAdminModal/ViewAdminModal.jsx";
import AddAdminModal from "../../components/Modals_su/AddAdminModal/AddAdminModal.jsx";

// Import salas modals
import AddSalaModal from "../../components/Modals_ad/SalaModals/AddSalaModal/AddSalaModal.tsx";
import DeleteSalaModal from "../../components/Modals_ad/SalaModals/DeleteSalaModal/DeleteSalaModal.jsx";
import ViewSalaModal from "../../components/Modals_ad/SalaModals/ViewSalaModal/ViewSalaModal.jsx";
import EditSalaModal from "../../components/Modals_ad/SalaModals/EditSalaModal/EditSalaModal.tsx";
import { set } from "react-hook-form";

// Import tipos servicio modals
import AddTipoServicioModal from "../../components/Modals_ad/TiposServiciosModals/AddTSModal/AddTSModal.tsx";
import DeleteTipoServicioModal from "../../components/Modals_ad/TiposServiciosModals/DeleteTSModal/DeleteTSModal.tsx";
import ViewTipoServicioModal from "../../components/Modals_ad/TiposServiciosModals/ViewTSModal/ViewTSModal.tsx";
import EditTipoServicioModal from "../../components/Modals_ad/TiposServiciosModals/EditTSModal/EditTSModal.tsx";

// Imágenes de los centros de eventos
const imagenesCentros = [centroImage1, centroImage2];

// Imágenes de los administradores
const imagenesAdministradores = [adminImage1, adminImage2];

// Imágenes de las salas
const imagenesSalas = [SalaImage1, SalaImage2];

// Imágenes de los tipos de servicio
const imagenesTipoServicio = [SalaImage1, SalaImage2];

const EntitiesList = () => {
  // Extrae el parámetro entitie de la URL
  const { entitie } = useParams();
  // Estado para almacenar los datos de las entidades
  const [entities, setEntities] = useState([]);
  // Estado para controlar la carga de datos
  // Se inicializa en true para mostrar un mensaje de carga
  const [loading, setLoading] = useState(true);
  // Estado para controlar la apertura del modal de visualizacion
  const [ViewModalOpen, setViewModalOpen] = useState(false);
  // Estado para controlar la apertura del modal de creación
  const [AddModalOpen, setAddModalOpen] = useState(false);
  // Estado para controlar la apertura del modal de edición
  const [EditModalOpen, setEditModalOpen] = useState(false);
  // Estado para controlar la apertura del modal de eliminación
  const [DeleteModalOpen, setDeleteModalOpen] = useState(false);
  // Estado para establecer si se está modificando una entidad
  const [isModifyingEntity, setIsModifyingEntity] = useState(false);
  // Para la alerta "toast"
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");

  // Estado para almacenar los datos del formulario de edición
  const [EditFormData, setEditFormData] = useState({
    NOMBRE: "",
    DESCRIPCION: "",
  });

  // Estado para almacenar los datos del formulario de edición de administrador.
  const [EditAdminFormData, setEditAdminFormData] = useState({
    CORREO_ELECTRONICO: "",
    HASH_CONTRASENA: "",
    PRIMER_NOMBRE: "",
    SEGUNDO_NOMBRE: "",
    PRIMER_APELLIDO: "",
    SEGUNDO_APELLIDO: "",
    DOCUMENTO_IDENTIDAD: "",
    FECHA_NACIMIENTO: "",
    TELEFONO_CONTACTO: "",
    DIRECCION_RESIDENCIA: "",
    FECHA_REGISTRO: "",
    ESTADO: "",
    ID_ROL_USUARIO: "",
  });

  // Estado para almacenar los datos del formulario de edición de una sala.
  const [EditSalaFormData, setEditSalaFormData] = useState({
    CAPACIDAD: "",
    NOMBRE: "",
    DESCRIPCION: "",
    NUMERO_SALA: "",
    PISO: "",
    DISPONIBLE: "",
    PRECIO_BASE_HORA: "",
    ID_CENTRO_EVENTOS: 88,
    ID_PERSONA: 16,
  });

  // Estado para almacenar los datos del formulario de edición de un tipo de servicio.
  const [EditTipoServicioFormData, setEditTipoServicioFormData] = useState({
    NOMBRE: "",
    DESCRIPCION: "",
    ID_PERSONA: 16,
    IMAGEN_CARTA: "",
  });

  // Estado para almacenar la entidad seleccionada para editar o eliminar
  const [SelectedEntity, setSelectedEntity] = useState(null);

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
    setLoading(true);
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
              id: centro.ID_CENTRO_EVENTOS,
              photo: imagenesCentros[index % imagenesCentros.length],
              name: centro.NOMBRE,
            }))
            // Se ordenan los centros por ID_CENTRO_EVENTOS
            .sort((a, b) => a.ID_CENTRO_EVENTOS - b.ID_CENTRO_EVENTOS);
          setEntities(centrosConImagen);
        }
      } else if (entitie == "administradores") {
        const dataAdmin = {
          CORREO_ELECTRONICO: "admni1ZZZ@correo.com",
          HASH_CONTRASENA: "hasheddd_password",
          PRIMER_NOMBRE: "Pedro",
          SEGUNDO_NOMBRE: "Carloss",
          PRIMER_APELLIDO: "Pérezz",
          SEGUNDO_APELLIDO: "Gómezz",
          DOCUMENTO_IDENTIDAD: "99342050",
          FECHA_NACIMIENTO: new Date("1990-02-01"),
          TELEFONO_CONTACTO: "08888800",
          DIRECCION_RESIDENCIA: "San José, Costa Rica",
          FECHA_REGISTRO: new Date("2024-01-01T19:21:12"),
          ESTADO: "A",
          ID_ROL_USUARIO: "A",
          ID_PERSONA: 41,
        };

        //const addData = await updateAdmin(dataAdmin);
        const data = await getAllAdmins();
        // Si no hay datos, se establece un array vacío
        if (data.length === 0) {
          setEntities([]);
        } else {
          // Si hay datos, se asignan las imágenes a los centros
          const administradoresConImagen = data
            .map((admin, index) => ({
              ...admin,
              id: admin.PRIMER_NOMBRE,
              photo:
                imagenesAdministradores[index % imagenesAdministradores.length],
              name: admin.CORREO_ELECTRONICO,
            }))
            // Se ordenan los centros por ID_CENTRO_EVENTOS
            .sort((a, b) => a.ID_PERSONA - b.ID_PERSONA);
          setEntities(administradoresConImagen);
        }
      } else if (entitie === "salas") { // --------------------------- SALAS ---------------------------
        const data = await getAllSalas();
        // Si no hay datos, se establece un array vacío
        if (data.length === 0) {
          setEntities([]);
        } else {
          // Si hay datos, se asignan las imágenes a las salas
          const salasConImagen = data
            .map((sala, index) => ({
              ...sala,
              photo: imagenesSalas[index % imagenesSalas.length],
              name: sala.NOMBRE,
            }))
            // Se ordenan las salas por ID_SALA
            .sort((a, b) => a.ID_SALA - b.ID_SALA);
          setEntities(salasConImagen);
        }
      } else if (entitie === "tiposServicios") { // --------------------------- TIPOS DE SERVICIO ---------------------------
        const data = await getAllTiposServicios();
        // Si no hay datos, se establece un array vacío
        if (data.length === 0) {
          setEntities([]);
        } else {
          // Si hay datos, se asignan las imágenes a los tipos de servicio
          const tiposServicioConImagen = data
            .map((tipo_servicio) => ({
              ...tipo_servicio,
              photo: '/images/tiposServicio/' + tipo_servicio.IMAGEN_CARTA + '.jpg',
              name: tipo_servicio.NOMBRE,
            }))
            // Se ordenan las salas por ID_TIPO_SERVICIO
            .sort((a, b) => a.ID_TIPO_SERVICIO - b.ID_TIPO_SERVICIO);
          setEntities(tiposServicioConImagen);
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
  }, [entitie]);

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
  const handleCrearCentro = async (nuevoCentro) => {
    // Codigo para crear un nuevo centro de eventos
    setIsModifyingEntity(true);
    try {
      console.log("Nuevo centro:", nuevoCentro);
      await insertCentro(nuevoCentro);
      setToastMessage("¡Centro agregado con éxito!");
      setToastType("success");
      setIsModifyingEntity(false);
      setAddModalOpen(false);
      fetchData();
    } catch (error) {
      console.error("Error al agregar centro:", error);
      setIsModifyingEntity(false);
    } finally {
      setShowToast(true);
    }
  };

  const handleCrearAdmin = async (nuevoAdmin) => {
    // Codigo para crear un nuevo centro de eventos
    setIsModifyingEntity(true);
    try {
      console.log("Nuevo admin:", nuevoAdmin);
      await insertAdmin(nuevoAdmin);
      setToastMessage("Administrador creado con éxito.");
      setToastType("success");
      setIsModifyingEntity(false);
      setShowToast(true);
      fetchData();
    } catch (error) {
      console.error("Error al agregar admin:", error);
      setIsModifyingEntity(false);
    }
  };

  const handleCrearSala = async (nuevaSala) => {
    // Codigo para crear una nueva sala
    setIsModifyingEntity(true);
    try {
      console.log("Nueva sala:", nuevaSala);
      await insertSala(nuevaSala);
      setToastMessage("¡Sala agregada con éxito!");
      setToastType("success");
      setIsModifyingEntity(false);
      setAddModalOpen(false);
      fetchData();
    } catch (error) {
      console.error("Error al agregar sala:", error);
      setIsModifyingEntity(false);
    } finally {
      setShowToast(true);
    }
  };

  const handleCrearTipoServicio = async (nuevoTipoServicio) => {
    // Codigo para crear un nuevo tipo de servicio
    setIsModifyingEntity(true);
    try {
      console.log("Nuevo tipo servicio:", nuevoTipoServicio);
      await insertTiposServicios(nuevoTipoServicio);
      setToastMessage("¡Tipo de servicio agregado con éxito!");
      setToastType("success");
      setIsModifyingEntity(false);
      setAddModalOpen(false);
      fetchData();
    } catch (error) {
      console.error("Error al agregar tipo servicio:", error);
      setIsModifyingEntity(false);
    } finally {
      setShowToast(true);
    }
  };

  // Función para abrir el modal de visualización
  const openViewModal = (centro) => {
    setSelectedEntity(centro);
    setViewModalOpen(true);
  };

  // Función para abrir el modal de editar
  const openEditModal = (entity) => {
    setSelectedEntity(entity);
    if (entitie === "centros") {
      setEditFormData({
        NOMBRE: entity.NOMBRE,
        DESCRIPCION: entity.DESCRIPCION,
      });
    } else if (entitie === "administradores") {
      setEditAdminFormData({
        CORREO_ELECTRONICO: entity.CORREO_ELECTRONICO,
        HASH_CONTRASENA: entity.HASH_CONTRASENA,
        PRIMER_NOMBRE: entity.PRIMER_NOMBRE,
        SEGUNDO_NOMBRE: entity.SEGUNDO_NOMBRE,
        PRIMER_APELLIDO: entity.PRIMER_APELLIDO,
        SEGUNDO_APELLIDO: entity.SEGUNDO_APELLIDO,
        DOCUMENTO_IDENTIDAD: entity.DOCUMENTO_IDENTIDAD,
        FECHA_NACIMIENTO: entity.FECHA_NACIMIENTO,
        TELEFONO_CONTACTO: entity.TELEFONO_CONTACTO,
        DIRECCION_RESIDENCIA: entity.DIRECCION_RESIDENCIA,
        FECHA_REGISTRO: entity.FECHA_REGISTRO,
        ESTADO: entity.ESTADO,
        ID_ROL_USUARIO: entity.ID_ROL_USUARIO,
      });
    } else if (entitie === "salas") {
      setEditSalaFormData({
        NOMBRE: entity.NOMBRE,
        DESCRIPCION: entity.DESCRIPCION,
        CAPACIDAD: entity.CAPACIDAD,
        NUMERO_SALA: entity.NUMERO_SALA,
        PISO: entity.PISO,
        DISPONIBLE: entity.DISPONIBLE,
        PRECIO_BASE_HORA: entity.PRECIO_BASE_HORA,
        ID_CENTRO_EVENTOS: 88,
        ID_PERSONA: 16,
      });
    } else if (entitie === "tiposServicios") {
      setEditTipoServicioFormData({
        NOMBRE: entity.NOMBRE,
        DESCRIPCION: entity.DESCRIPCION,
        ID_PERSONA: 16,
        IMAGEN_CARTA: entity.IMAGEN_CARTA,
      });
    }
    setEditModalOpen(true);
  };

  // Función para abrir el modal de eliminación
  const openDeleteModal = (centro) => {
    setSelectedEntity(centro);
    setDeleteModalOpen(true);
  };

  // Función para manejar el cambio en los campos del formulario de edición
  // Se actualiza el estado del formulario con los nuevos valores
  const handleEditChange = (e) => {
    setEditFormData({ ...EditFormData, [e.target.name]: e.target.value });
  };

  const handleEditAdminChange = (e) => {
    setEditAdminFormData({
      ...EditAdminFormData,
      [e.target.name]: e.target.value,
    });
  };

  const handleEditSalaChange = (e) => {
    setEditSalaFormData({
      ...EditSalaFormData,
      [e.target.name]: e.target.value,
    });
  };

  const handleEditTipoServicioChange = e => {
    setEditTipoServicioFormData({ ...EditTipoServicioFormData, [e.target.name]: e.target.value });
  };


  // Función para manejar el guardado de los cambios en el modal de edición
  const handleEditSave = async (data) => {
    setIsModifyingEntity(true);
    try {
      await updateCentro(SelectedEntity.ID_CENTRO_EVENTOS, {
        ...EditFormData,
        NOMBRE: data.nombre,
        DESCRIPCION: data.descripcion,
      });
      setIsModifyingEntity(false);
      setEditModalOpen(false);
      fetchData();
    } catch (error) {
      console.error("Error al actualizar centro:", error);
      setIsModifyingEntity(false);
    }
  };

  // Para admin
  const handleAdminEditSave = async () => {
    setIsModifyingEntity(true);
    try {
      await updateAdmin(SelectedEntity.ID_PERSONA, EditAdminFormData);
      setIsModifyingEntity(false);
      setEditModalOpen(false);
      setToastMessage("Administrador editado con éxito.");
      setToastType("success");
      setShowToast(true);
      fetchData();
    } catch (error) {
      console.error("Error al actualizar centro:", error);
      setIsModifyingEntity(false);
    }
  };

  // Para sala
  const handleSalaEditSave = async () => {
    setIsModifyingEntity(true);
    try {
      await updateSala(SelectedEntity.ID_SALA, EditSalaFormData);
      setIsModifyingEntity(false);
      setEditModalOpen(false);
      setToastMessage("Sala editada con éxito.");
      setToastType("success");
      setShowToast(true);
      fetchData();
    } catch (error) {
      console.error("Error al actualizar sala:", error);
      setIsModifyingEntity(false);
    }
  };

  // Para tipo servicio
  const handleTipoServicioEditSave = async () => {
    setIsModifyingEntity(true);
    try {
      await updateTiposServicios(SelectedEntity.ID_TIPO_SERVICIO, EditTipoServicioFormData);
      setIsModifyingEntity(false);
      setEditModalOpen(false);
      setToastMessage("Tipo de servicio editado con éxito.");
      setToastType("success");
      setShowToast(true);
      fetchData();
    } catch (error) {
      console.error("Error al actualizar tipo servicio:", error);
      setIsModifyingEntity(false);
    }
  };

  // Función para manejar la confirmación de eliminación de Centros
  const handleDeleteConfirm = async () => {
    setIsModifyingEntity(true);
    try {
      await deleteCentro(SelectedEntity.ID_CENTRO_EVENTOS);
      setIsModifyingEntity(false);
      setDeleteModalOpen(false);
      fetchData();
    } catch (error) {
      console.error("Error al actualizar centro:", error);
      setIsModifyingEntity(false);
    }
  };

  // Función para manejar la confirmación de eliminación de Administradores
  const handleAdminDeleteConfirm = async () => {
    setIsModifyingEntity(true);
    try {
      await deleteAdmin(SelectedEntity.ID_PERSONA);
      setIsModifyingEntity(false);
      setDeleteModalOpen(false);
      setToastMessage("Administrador eliminado con éxito.");
      setToastType("success");
      setShowToast(true);
      fetchData();
    } catch (error) {
      console.error("Error al actualizar admin:", error);
      setIsModifyingEntity(false);
    }
  };

  // Función para manejar la confirmación de eliminación de Salas
  const handleSalaDeleteConfirm = async () => {
    setIsModifyingEntity(true);
    try {
      await deleteSala(SelectedEntity.ID_SALA);
      setIsModifyingEntity(false);
      setDeleteModalOpen(false);
      setToastMessage("Sala eliminado con éxito.");
      setToastType("success");
      setShowToast(true);
      fetchData();
    } catch (error) {
      console.error("Error al eliminar sala:", error);
      setIsModifyingEntity(false);
    }
  };

  const handleTipoServicioDeleteConfirm = async () => {
    setIsModifyingEntity(true);
    try {
      await deleteTiposServicios(SelectedEntity.ID_TIPO_SERVICIO);
      setIsModifyingEntity(false);
      setDeleteModalOpen(false);
      setToastMessage("Tipo Servicio eliminado con éxito.");
      setToastType("success");
      setShowToast(true);
      fetchData();
    } catch (error) {
      console.error("Error al eliminar tipo servicio:", error);
      setIsModifyingEntity(false);
    }
  };

  return (
    <div className="entity-list-container">
      <div className="entity-list-header">
        <h2>{title}</h2>
        <button className="btn-add" onClick={() => setAddModalOpen(true)}>
          Agregar
        </button>
      </div>
      {loading ? (
        <div className="description-message">
          Cargando datos...
          <Loading />
        </div>
      ) : entities.length === 0 ? (
        <div className="description-message">No hay {entitie} disponibles.</div>
      ) : (
        <>
          <div className="entity-list">
            {currentItems.map((item) => (
              <EntityCard
                key={item.id}
                entity={item}
                type={entitie}
                onView={() => openViewModal(item)}
                onEdit={() => openEditModal(item)}
                onDelete={() => openDeleteModal(item)}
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
      {/* Modales para editar y eliminar */}
      {/* Modal de edición */}
      {/* Se muestra si EditModalOpen es verdadero */}
      {EditModalOpen && entitie === "centros" && (
        <EditCentroModal
          formData={EditFormData}
          onSave={handleEditSave}
          onClose={() => setEditModalOpen(false)}
          isLoading={isModifyingEntity}
        />
      )}

      {EditModalOpen && entitie === "administradores" && (
        <EditAdminModal
          formData={EditAdminFormData}
          onChange={handleEditAdminChange}
          onSave={handleAdminEditSave}
          onClose={() => setEditModalOpen(false)}
          isLoading={isModifyingEntity}
        />
      )}

      {EditModalOpen && entitie === "salas" && (
        <EditSalaModal
          formData={EditSalaFormData}
          onChange={handleEditSalaChange}
          onSave={handleSalaEditSave}
          onClose={() => setEditModalOpen(false)}
          isLoading={isModifyingEntity}
        />
      )}

      {EditModalOpen && entitie === "tiposServicios" && (
        <EditTipoServicioModal
          formData={EditTipoServicioFormData}
          onChange={handleEditTipoServicioChange}
          onSave={handleTipoServicioEditSave}
          onClose={() => setEditModalOpen(false)}
          isLoading={isModifyingEntity}
        />
      )}

      {/* Modal de eliminación */}
      {/* Se muestra si DeleteModalOpen es verdadero */}
      {DeleteModalOpen && entitie === "centros" && (
        <DeleteCentroModal
          onClose={() => setDeleteModalOpen(false)}
          onConfirm={handleDeleteConfirm}
          isLoading={isModifyingEntity}
        />
      )}

      {DeleteModalOpen && entitie === "administradores" && (
        <DeleteAdminModal
          onClose={() => setDeleteModalOpen(false)}
          onConfirm={handleAdminDeleteConfirm}
          isLoading={isModifyingEntity}
        />
      )}

      {DeleteModalOpen && entitie === "salas" && (
        <DeleteSalaModal
          onClose={() => setDeleteModalOpen(false)}
          onConfirm={handleSalaDeleteConfirm}
          isLoading={isModifyingEntity}
        />
      )}

      {DeleteModalOpen && entitie === "tiposServicios" && (
        <DeleteTipoServicioModal
          onClose={() => setDeleteModalOpen(false)}
          onConfirm={handleTipoServicioDeleteConfirm}
          isLoading={isModifyingEntity}
        />
      )}

      {AddModalOpen && entitie === "centros" && (
        <Add_modal
          onClose={() => setAddModalOpen(false)}
          onCreate={handleCrearCentro}
          isLoading={isModifyingEntity}
        />
      )}

      {AddModalOpen && entitie === "administradores" && (
        <AddAdminModal
          onClose={() => setAddModalOpen(false)}
          onCreate={handleCrearAdmin}
          isLoading={isModifyingEntity}
        />
      )}

      {AddModalOpen && entitie === "salas" && (
        <AddSalaModal
          onClose={() => setAddModalOpen(false)}
          onCreate={handleCrearSala}
          isLoading={isModifyingEntity}
        />
      )}

      {AddModalOpen && entitie === "tiposServicios" && (
        <AddTipoServicioModal
          onClose={() => setAddModalOpen(false)}
          onCreate={handleCrearTipoServicio}
          isLoading={isModifyingEntity}
        />
      )}

      {ViewModalOpen && SelectedEntity && entitie === "centros" && (
        <ViewModal
          entity={SelectedEntity}
          onClose={() => setViewModalOpen(false)}
        />
      )}
      {ViewModalOpen && SelectedEntity && entitie === "administradores" && (
        <ViewAdminModal
          entity={SelectedEntity}
          onClose={() => setViewModalOpen(false)}
        />
      )}
      {ViewModalOpen && SelectedEntity && entitie === "salas" && (
        <ViewSalaModal
          entity={SelectedEntity}
          onClose={() => setViewModalOpen(false)}
        />
      )}
      {ViewModalOpen && SelectedEntity && entitie === "tiposServicios" && (
        <ViewTipoServicioModal
          entity={SelectedEntity}
          onClose={() => setViewModalOpen(false)}
        />
      )}
      <ToastMessage
        show={showToast}
        onClose={() => setShowToast(false)}
        type={toastType}
        body={toastMessage}
      />
    </div>
  );
};

export default EntitiesList;
