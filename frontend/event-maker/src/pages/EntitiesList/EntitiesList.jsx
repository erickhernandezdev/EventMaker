import React, { useState, useEffect } from "react";
import EntityCard from "../../components/ItemCard/EntityCard";
import "./EntitiesList.css";
import adminImage1 from "../../assets/imgs/adminPlaceholder.jpeg";
import adminImage2 from "../../assets/imgs/admin2Placeholder.jpg";
import centroImage1 from "../../assets/imgs/background.jpg";
import centroImage2 from "../../assets/imgs/background0.jpg";
import SalaImage1 from "../../assets/imgs/sala1.jpg";
import SalaImage2 from "../../assets/imgs/sala2.jpg";
import SImage from "../../assets/imgs/Catering Card.jpg";
import Loading from "../../components/Loading/Loading.jsx";
import ToastMessage from "../../components/ToastMessage/ToastMessage.jsx";
import tipoEquipoImage1 from "../../assets/imgs/computadora.jpg";
import tipoEquipoImage2 from "../../assets/imgs/lucesEscenario.jpg";

// TODO:
/* eslint-disable complexity */

// Imports Centros
import {
  getAllCentros,
  insertCentro,
  deleteCentro,
  updateCentro,
  buscarCentros,
  filtrarCentros,
} from "../../api/centroEventos";

// Imports Admin
import {
  getAllAdmins,
  buscarAdministradores,
  insertAdmin,
  deleteAdmin,
  updateAdmin,
  filtrarAdministradores,
} from "../../api/administradores.js";

// Imports Salas
import {
  getAllSalas,
  insertSala,
  deleteSala,
  updateSala,
  buscarSalas,
  filtrarSalas,
} from "../../api/salas.js";


// Imports clientes
import {
  getAllClients,
  deleteClient,
  updateClient,
  buscarClientes,
  filtrarClientes
} from "../../api/clients.js";

// Imports Servicios
import {
  getAllServicios,
  insertServicio,
  updateServicio,
  deleteServicio,
  buscarServicios,
  filtrarServicios,
} from "../../api/servicios.js";

// Imports Tipos de Evento
import {
  getAllTiposEventos,
  insertTipoEvento,
  updateTipoEvento,
  deleteTipoEvento,
  buscarTiposEventos,
  filtrarTiposEventos,
} from "../../api/tiposEventos.js";

// Imports Tipos de Servicios
import {
  getAllTiposServicios,
  insertTiposServicios,
  deleteTiposServicios,
  updateTiposServicios,
  buscarTiposServicios,
  filtrarTiposServicios,
} from "../../api/tiposServicios";

import {
  getAllEquipos,
  insertEquipo,
  updateEquipo,
  deleteEquipo,
  buscarEquipos,
  filtrarEquipos,
} from "../../api/equipo.js";

// Imports Tipo de equipo físico
import {
  getAllEquiposTipo,
  insertEquiposTipo,
  deleteEquiposTipo,
  updateEquiposTipo,
  filtrarEquiposTipo,
  buscarEquiposTipo,
} from "../../api/tipoEquipo.js";

// Imports modelos de equipo físico
import {
  getAllModelosEquipo,
  insertModeloEquipo,
  deleteModeloEquipo,
  updateModeloEquipo,
  buscarModelos,
  filtrarModelosEquipo
} from "../../api/modelosEquipo.js";

// Imports del historial de la reserva de un cliente
import {
  getAllReservasHistorial,
  deleteReservaHistorial,
} from "../../api/historialAdmin.js"

// Import centro modals
import EditCentroModal from "../../components/Modals_su/EditCentroModal/editCentroModal";
import DeleteCentroModal from "../../components/Modals_su/DeleteCentroModal/deleteCentroModal";
import AddCentroModal from "../../components/Modals_su/AddCentroModal/add_modal.jsx";
import ViewCentroModal from "../../components/Modals_su/view_modal/view_modal";

// Import admin modals
import EditAdminModal2 from "../../components/Modals_su/EditAdminModal/editAdminModal2.jsx";
import DeleteAdminModal from "../../components/Modals_su/DeleteAdminModal/deleteAdminModal.jsx";
import ViewAdminModal from "../../components/Modals_su/ViewAdminModal/ViewAdminModal.jsx";
import AddAdminModal from "../../components/Modals_su/AddAdminModal/AddAdminModal.jsx";

// Import sala modals
import AddSalaModal from "../../components/Modals_ad/SalaModals/AddSalaModal/AddSalaModal.jsx";
import DeleteSalaModal from "../../components/Modals_ad/SalaModals/DeleteSalaModal/DeleteSalaModal.jsx";
import ViewSalaModal from "../../components/Modals_ad/SalaModals/ViewSalaModal/ViewSalaModal.jsx";
import EditSalaModal from "../../components/Modals_ad/SalaModals/EditSalaModal/EditSalaModal.jsx";

// Import servicios adicionales modals
import AddServicioModal from "../../components/Modals_ad/ServiciosModals/AddServicioModal/AddServicioModal.jsx";
import EditServicioModal from "../../components/Modals_ad/ServiciosModals/EditServicioModal/EditServicioModal.jsx";
import DeleteServicioModal from "../../components/Modals_ad/ServiciosModals/DeleteServicioModal/DeleteServicioModal.jsx";
import ViewServicioModal from "../../components/Modals_ad/ServiciosModals/ViewServicioModal/ViewServicioModal.jsx";

// Import tipos de eventos modals
import AddTipoEventoModal from "../../components/Modals_ad/TipoEventoModals/AddTipoEventoModal/AddTipoEventoModal.jsx";
import EditTipoEventoModal from "../../components/Modals_ad/TipoEventoModals/EditTipoEventoModal/EditTipoEventoModal.jsx";
import DeleteTipoEventoModal from "../../components/Modals_ad/TipoEventoModals/DeleteTipoEventoModal/DeleteTipoEventoModal.jsx";
import ViewTipoEventoModal from "../../components/Modals_ad/TipoEventoModals/ViewTipoEventoModal/ViewTipoEventoModal.jsx";

// Import equipo modals
import EditEquipoModal from "../../components/Modals_ad/Equipo/EditEquipoModal/editEquipoModal.jsx";
import DeleteEquipoModal from "../../components/Modals_ad/Equipo/DeleteEquipoModal/deleteEquipoModal.jsx";
import ViewEquipoModal from "../../components/Modals_ad/Equipo/ViewEquipoModal/ViewEquipoModal.jsx";
import AddEquipoModal from "../../components/Modals_ad/Equipo/AddEquipoModal/AddEquipoModal.jsx";
// Import tipo de equipo modals
import EditTipoModal from "../../components/ModalsEquipo/EditTipoModal/EditTipoModal.jsx";
import DeleteTipoModal from "../../components/ModalsEquipo/DeleteTipoModal/DeleteTipoModal.jsx";
import ViewTipoModal from "../../components/ModalsEquipo/ViewTipoModal/ViewTipoModal.jsx";
import AddTipoModal from "../../components/ModalsEquipo/AddTipoModal/AddTipoModal.jsx";

// Import reserva modals
import ViewHistoriaReservaModal from "../../components/Modals_ad/HistorialReservaModals/ViewHistorialReservaModal/ViewHistoriaReservaModal.jsx";
import EliminarReservaModal from "../../components/Modals_ad/HistorialReservaModals/EliminarReservaModal/EliminarReservaModal.jsx";

// Importar la SearchBar
import SearchBar from "../../components/SearchBar/SearchBar.jsx";

// Importar el filtro
import DropdownFilter from "../../components/DropDownFilter/DropDownFilter.jsx";

// Import tipos servicio modals
import AddTipoServicioModal from "../../components/Modals_ad/TiposServiciosModals/AddTSModal/AddTSModal.jsx";
import DeleteTipoServicioModal from "../../components/Modals_ad/TiposServiciosModals/DeleteTSModal/DeleteTSModal.jsx";
import ViewTipoServicioModal from "../../components/Modals_ad/TiposServiciosModals/ViewTSModal/ViewTSModal.jsx";
import EditTipoServicioModal from "../../components/Modals_ad/TiposServiciosModals/EditTSModal/EditTSModal.jsx";

// Importar modales de modelos de equipo físico 
import ViewModelModal from "../../components/Modals_ad/ModelModals/ViewModelModal/ViewModelModal.jsx";
import AddModelModal from "../../components/Modals_ad/ModelModals/AddModelModal/AddModelModal.jsx";
import DeleteModelModal from "../../components/Modals_ad/ModelModals/DeleteModelModal/DeleteModelModal.jsx";
import EditModelModal from "../../components/Modals_ad/ModelModals/EditModelModal/EditModelModal.jsx";

import { getModeloById } from "../../api/getModelo.js";

// Imágenes de los centros de eventos
const imagenesCentros = [centroImage1, centroImage2];

// Imágenes de los administradores
const imagenesAdministradores = [adminImage1, adminImage2];

// Imágenes de las salas
const imagenesSalas = [SalaImage1, SalaImage2];

// Imagenes del tipo de equipo físico
const imagenesTipo = [tipoEquipoImage1, tipoEquipoImage2];

const EntitiesList = ({ entitie, title }) => {
  console.log(`Request made to: http://localhost:3000/api/${entitie}`);

  console.log('Entitie:', entitie); // Aquí se imprime lo que está llegando
  // Estado para almacenar los datos de las entidades
  const [entities, setEntities] = useState([]);

  // Estado para controlar la carga de datos
  const [loading, setLoading] = useState(true);

  // Estados para manejar modales
  const [ViewModalOpen, setViewModalOpen] = useState(false);
  const [AddModalOpen, setAddModalOpen] = useState(false);
  const [EditModalOpen, setEditModalOpen] = useState(false);
  const [DeleteModalOpen, setDeleteModalOpen] = useState(false);

  // Estado para controlar si hay una operación en curso
  const [isModifyingEntity, setIsModifyingEntity] = useState(false);

  // Estados para manejar el historial de reservas 
  const [serviciosMap, setServiciosMap] = useState(new Map());
  const [salasMap, setSalasMap] = useState(new Map());

  // Estados de formulario de edición
  const [EditFormData, setEditFormData] = useState({
    NOMBRE: "",
    DESCRIPCION: "",
  });

  // Opciones del dropdown filter
  const filterOptions = [
    { value: 'AZ', label: 'A-Z' },
    { value: 'ZA', label: 'Z-A' },
    { value: 'INACTIVOS', label: 'Inactivos' }
  ];

  const filterOptionsClient = [
    { value: 'AZ', label: 'A-Z Activos' },
    { value: 'ZA', label: 'Z-A Activos' },
    { value: 'INACTIVOS', label: 'A-Z Inactivos' },
    { value: 'INACTIVOS_ZA', label: 'Z-A Inactivos' }
  ];

  const filterOptionsModelos = [
    { value: 'NOMBRE_AZ', label: 'Nombre A-Z' },
    { value: 'NOMBRE_ZA', label: 'Nombre Z-A' },
    { value: 'MARCA_AZ', label: 'Marca A-Z' },
    { value: 'MARCA_ZA', label: 'Marca Z-A' },
    { value: 'MODELO_AZ', label: 'Modelo A-Z' },
    { value: 'MODELO_ZA', label: 'Modelo Z-A' }
  ];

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
  });

  // Estado para almacenar los datos del formulario de edición de un servicio adicional.
  const [EditServicioFormData, setEditServicioFormData] = useState({
    NOMBRE: "",
    DESCRIPCION: "",
    DISPONIBLE: "",
    PRECIO_UNIDAD_SERVICIO: "",
  });

  // Estado para almacenar los datos del formulario de edición de un equipo.
  const [EditEquipoFormData, setEditEquipoFormData] = useState({
    SERIE_DISPOSITIVO: "",
    DISPONIBLE: 0,
    PARA_SERVICIO: 0,
    ID_CENTRO_EVENTOS: 0, // selected from a list
    ID_SALA: null, // Can be null it's optional
    ID_PERSONA: 0, // ID of the person responsible
    ID_MODELO_EQUIPO: 0, // ID of the equipment model
  });

  const [EditTipoEquipoFormData, setEditTipoFormData] = useState({
    NOMBRE: "",
    DESCRIPCION: "",
  });

  // Estado para almacenar los datos del formulario de edición de un modelo de equipo.
  const [EditModelFormData, setEditModelFormData] = useState({
    NOMBRE: "",
    MARCA: "",
    DESCRIPCION: "",
    MODELO: "",
    ID_TIPO_EQUIPO: 0,
    ID_MODELO_EQUIPO: 0
  });

  // Estado para almacenar los datos del formulario de edición de un tipo de evento.
  const [EditTipoEventoFormData, setEditTipoEventoFormData] = useState({
    NOMBRE: "",
    DESCRIPCION: ""
  });

  // Estado para almacenar la entidad seleccionada para editar o eliminar
  const [SelectedEntity, setSelectedEntity] = useState(null);

  // Para manejar los casos en que se necesita almacenar una lista de tipos, como en tipos de 
  // equipo físico
  const [tiposMap, setTiposMap] = useState(new Map());


  // Estados para paginación
  const itemsPerPage = 4;
  const [currentPage, setCurrentPage] = useState(1);

  // Estados para ToastMessage
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");

  // -----------------------------
  // Funciones de mapeo de datos
  // -----------------------------
  const mapAndSetCentros = (data) => {
    const mapped = data
      .map((c, idx) => ({
        ...c,
        id: c.ID_CENTRO_EVENTOS,
        photo: imagenesCentros[idx % imagenesCentros.length],
        name: c.NOMBRE,
      }));
    setEntities(mapped);
  };

  // Mapeo para admins sin sort.
  const mapAndSetAdmins = (data) => {
    const mapped = data.map((a, idx) => ({
      ...a,
      id: a.CORREO_ELECTRONICO, // Usa el ID único de la base de datos. Sino no sirve.
      photo: imagenesAdministradores[idx % imagenesAdministradores.length],
      name: a.PRIMER_NOMBRE,
    }));
    setEntities(mapped);
  };

  // Mapeo para salas sin sort.
  const mapAndSetSalas = (data) => {
    const mapped = data
      .map((s, idx) => ({
        ...s,
        id: s.ID_SALA,
        photo: imagenesSalas[idx % imagenesSalas.length],
        name: s.NOMBRE,
      }));
    setEntities(mapped);
  };

  const mapAndSetServicios = (data) => {
    const mapped = data
      .map((c) => ({
        ...c,
        id: c.ID_SERVICIO,
        photo: SImage,
        name: c.NOMBRE,
      }));
    setEntities(mapped);
  };

  // Mapeo para tipos de servicio sin sort.
  const mapAndSetTiposServicios = (data) => {
    const mapped = data
      .map((s, idx) => ({
        ...s,
        id: s.ID_TIPO_SERVICIO,
        name: s.NOMBRE,
      }));
    setEntities(mapped);
  };

  // Mapeo para clientes ¿sin sort?.
  const mapAndSetClients = (data) => {
    const mapped = data.map((a) => ({
      ...a,
      id: a.CORREO_ELECTRONICO,
      name: a.PRIMER_NOMBRE + " " + a.PRIMER_APELLIDO,
    }));
    setEntities(mapped);
  };

  const mapAndSetEquipo = async (data) => {
    try {
      const mappingPromises = data.map(async (e) => {
        const modelo = await getModeloById(e.ID_MODELO_EQUIPO);

        const modeloName = modelo ? modelo.NOMBRE : "Modelo Desconocido";

        return {
          ...e,
          id: e.ID_EQUIPO_FISICO,
          name: modeloName + "        " + e.SERIE_DISPOSITIVO,
        };
      });

      // Promise.all para esperar a que todas las promesas del mapeo se completen
      const mapped = await Promise.all(mappingPromises);

      setEntities(mapped);

    } catch (error) {
      console.error("Error al mapear los equipos con sus modelos:", error);
    }
  };

  // Tipo de equipo físico
  const mapAndSetTipo = (data) => {
    const mapped = data
      .map((t, idx) => ({
        ...t,
        id: t.ID_TIPO_EQUIPO,
        name: t.NOMBRE,
      }))
    setEntities(mapped);
  };

  // Modelo de equipo físico
  const mapAndSetModelosEquipo = (data) => {
    const mapped = data
      .map((t) => ({
        ...t,
        id: t.ID_MODELO_EQUIPO,
        name: t.NOMBRE,
        brand: t.MARCA,
        modele: t.MODELO,
      }))
    setEntities(mapped);
  };

  const mapAndSetTiposEventos = (data) => {
    const mapped = data
      .map((c) => ({
        ...c,
        id: c.ID_SERVICIO,
        name: c.NOMBRE,
      }));
    setEntities(mapped);
  };

  const mapAndSetReservas = (data) => {
    const mapped = data
      .map((t) => ({
        ...t,
        id: t.ID_RESERVACION,
        name: t.TIPO_EVENTO,
        nameUser: t.PRIMER_NOMBRE,
        lastNameUser: t.PRIMER_APELLIDO,
        email: t.CORREO_ELECTRONICO,
        date: ((f => `${f.getDate().toString().padStart(2, '0')}-${(f.getMonth() + 1).toString().padStart(2, '0')}-${f.getFullYear()}`)(new Date(t.FECHA_INICIO))),
        startTime: new Date(t.FECHA_INICIO).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
        endTime: new Date(t.FECHA_FINAL).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
      }))
    setEntities(mapped);
  };

  // Carga inicial y recarga
  const fetchData = async () => {
    setLoading(true);
    try {
      if (entitie === "centros") {
        const data = await getAllCentros();
        if (data.length === 0) {
          setEntities([]);
        } else {
          mapAndSetCentros(data);
        }
      } else if (entitie === "administradores") {
        const data = await getAllAdmins();
        if (data.length === 0) {
          setEntities([]);
        } else {
          mapAndSetAdmins(data);
        }
      } else if (entitie === "salas") { // --------------------------- SALAS ---------------------------
        const data = await getAllSalas();
        if (data.length === 0) {
          setEntities([]);
        } else {
          mapAndSetSalas(data);
        }
      } else if (entitie === "tiposServicios") { // --------------------------- TIPOS DE SERVICIO ---------------------------
        const data = await getAllTiposServicios();
        // Si no hay datos, se establece un array vacío
        if (data.length === 0) {
          setEntities([]);
        } else {
          mapAndSetTiposServicios(data)
        }
      } else if (entitie === "clientes") {
        const data = await getAllClients();
        if (data.length === 0) {
          setEntities([]);
        } else {
          mapAndSetClients(data);
        }
      } else if (entitie === "servicios") { // --------------------------- SERVICIOS ---------------------------
        const data = await getAllServicios();
        if (data.length === 0) {
          setEntities([]);
        } else {
          mapAndSetServicios(data);
        }
      } else if (entitie === "equipo") {
        const delayPromise = new Promise(resolve => setTimeout(resolve, 8000));

        const dataPromise = getAllEquipos().then(data => {
          if (data && data.length > 0) {
            // mapAndSetEquipo es async, por lo que devuelve una promesa
            return mapAndSetEquipo(data);
          }
          return Promise.resolve(); // Si no hay datos, resolver
        });

        await Promise.all([dataPromise, delayPromise]);

      } else if (entitie === "tipoEquipo") {
        const data = await getAllEquiposTipo();
        if (data.length === 0) {
          setEntities([]);
        } else {
          mapAndSetTipo(data);
        }
      } else if (entitie === "modelosEquipo") {
        const data = await getAllModelosEquipo();
        if (!data.modelos || data.modelos.length === 0) {
          setEntities([]);
        } else {
          mapAndSetModelosEquipo(data.modelos);
        }
        if (data.tipos && data.tipos.length > 0) {
          // mapeamos el array
          const tiposMap = new Map(
            data.tipos.map(tipo => [tipo.ID_TIPO_EQUIPO, tipo.NOMBRE])
          );
          setTiposMap(tiposMap);
        } else {
          setTiposMap(new Map()); // Mapa vacío si no hay datos
        }
      } else if (entitie === "tiposEventos") { // --------------------------- SERVICIOS ---------------------------
        const data = await getAllTiposEventos();
        if (data.length === 0) {
          setEntities([]);
        } else {
          mapAndSetTiposEventos(data);
        }
      }
      else if (entitie === "reservaClientes") {
        const data = await getAllReservasHistorial();
        console.log(data);
        if (!data.reservas || data.reservas.length === 0) {
          setEntities([]);
        } else {
          mapAndSetReservas(data.reservas);
        }
        // Mapear servicios por ID_RESERVACION
        if (data.servicios && data.servicios.length > 0) {
          const serviciosMap = new Map();
          data.servicios.forEach(servicio => {
            const id = servicio.ID_RESERVACION;
            if (!serviciosMap.has(id)) {
              serviciosMap.set(id, []);
            }
            serviciosMap.get(id).push(servicio);
          });
          setServiciosMap(serviciosMap);
        } else {
          setServiciosMap(new Map()); // Mapa vacío si no hay datos
        }

        // Mapear salas por ID_RESERVACION
        if (data.salas && data.salas.length > 0) {
          const salasMap = new Map();
          data.salas.forEach(sala => {
            const id = sala.ID_RESERVACION;
            if (!salasMap.has(id)) {
              salasMap.set(id, []);
            }
            salasMap.get(id).push(sala);
          });
          setSalasMap(salasMap);
        } else {
          setSalasMap(new Map()); // Mapa vacío si no hay datos
        }
      }
    } catch (error) {
      console.error("Error al cargar entidades:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
    setCurrentPage(1);
  }, [entitie]);

  // Búsqueda según entidad
  const handleSearch = async (query) => {
    setLoading(true);
    setCurrentPage(1);
    try {
      if (entitie === "administradores") {
        const resultados = await buscarAdministradores(query);
        mapAndSetAdmins(resultados);
      } else if (entitie === "salas") {
        const resultados = await buscarSalas(query);
        mapAndSetSalas(resultados);
      } else if (entitie === "tiposServicios") {
        const resultados = await buscarTiposServicios(query);
        mapAndSetTiposServicios(resultados);
      } else if (entitie == "clientes") {
        const resultados = await buscarClientes(query);
        mapAndSetClients(resultados);
      } else if (entitie === "tipoEquipo") {
        const resultados = await buscarEquiposTipo(query);
        mapAndSetTipo(resultados);
      } else if (entitie === "servicios") {
        const resultados = await buscarServicios(query);
        mapAndSetServicios(resultados);
      } else if (entitie === "centros") {
        const resultados = await buscarCentros(query);
        mapAndSetCentros(resultados);
      } else if (entitie === "modelosEquipo") {
        const resultados = await buscarModelos(query);
        mapAndSetModelosEquipo(resultados);
      } else if (entitie === "equipo") {
        const resultados = await buscarEquipos(query);
        mapAndSetEquipo(resultados);
      } else if (entitie === "tiposEventos") {
        const resultados = await buscarTiposEventos(query);
        mapAndSetTiposEventos(resultados);
      }
    } catch (error) {
      console.error("Error en búsqueda:", error);
      // Si ocurre error, recargamos la lista completa
      await fetchData();
    }
    setLoading(false);
  };

  // Paginación
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = entities.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(entities.length / itemsPerPage);

  // Funciones CRUD para cada tipo
  const handleCrearCentro = async (nuevoCentro) => {
    setIsModifyingEntity(true);
    try {
      await insertCentro(nuevoCentro);
      setToastMessage("¡Centro agregado con éxito!");
      setToastType("success");
      setAddModalOpen(false);
      await fetchData();
    } catch (error) {
      console.error("Error al agregar centro:", error);
      setToastMessage("Error al agregar centro.");
      setToastType("error");
    } finally {
      setIsModifyingEntity(false);
      setShowToast(true);
    }
  };

  const handleCrearAdmin = async (nuevoAdmin) => {
    setIsModifyingEntity(true);
    try {
      await insertAdmin(nuevoAdmin);
      setToastMessage("Administrador creado con éxito.");
      setToastType("success");
      setShowToast(true);
      await fetchData();
    } catch (error) {
      console.error("Error al agregar admin:", error);
      setToastMessage("Error al agregar administrador.");
      setToastType("error");
      setShowToast(true);
    } finally {
      setIsModifyingEntity(false);
    }
  };

  const handleCrearSala = async (nuevaSala) => {
    // Codigo para crear una nueva sala
    setIsModifyingEntity(true);
    try {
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

  const handleCrearServicio = async (nuevoServicio) => {
    setIsModifyingEntity(true);
    try {
      await insertServicio(nuevoServicio);
      setToastMessage("Servicio agregado con éxito!");
      setToastType("success");
      setAddModalOpen(false);
      await fetchData();
    } catch (error) {
      console.error("Error al agregar servicio:", error);
      setToastMessage("Error al agregar servicio.");
      setToastType("error");
    } finally {
      setIsModifyingEntity(false);
      setShowToast(true);
    }
  };

  const handleCrearEquipo = async (nuevoEquipo) => {
    setIsModifyingEntity(true);
    try {
      await insertEquipo(nuevoEquipo);
      setToastMessage("Equipo creado con éxito.");
      setToastType("success");
      setShowToast(true);
      await fetchData();
    } catch (error) {
      console.error("Error al agregar Equipo:", error);
      setToastMessage("Error al agregar Equipo.");
      setToastType("error");
      setShowToast(true);
    } finally {
      setIsModifyingEntity(false);
    }
  }

  // Crear un tipo de equipo físico
  const handleCrearTipo = async (nuevoTipo) => {
    setIsModifyingEntity(true);
    try {
      await insertEquiposTipo(nuevoTipo);
      setToastMessage("Tipo de equipo agregado con éxito!");
      setToastType("success");
      setAddModalOpen(false);
      await fetchData();
    } catch (error) {
      console.error("Error al agregar tipo de equipo:", error);
      setToastMessage("Error al agregar tipo de equipo.");
      setToastType("error");
    } finally {
      setIsModifyingEntity(false);
      setShowToast(true);
    }
  };

  // Crear un tipo de equipo físico
  const handleCrearModelo = async (nuevoModelo) => {
    setIsModifyingEntity(true);
    try {
      await insertModeloEquipo(nuevoModelo);
      setToastMessage("Modelo de equipo agregado con éxito!");
      setToastType("success");
      setAddModalOpen(false);
      await fetchData();
    } catch (error) {
      console.error("Error al agregar modelo de equipo:", error);
      setToastMessage("Error al agregar modelo de equipo.");
      setToastType("error");
    } finally {
      setIsModifyingEntity(false);
      setShowToast(true);
    }
  };

  const handleCrearTipoEvento = async (nuevoTipoEvento) => {
    setIsModifyingEntity(true);
    try {
      await insertTipoEvento(nuevoTipoEvento);
      setToastMessage("Tipo de evento agregado con éxito!");
      setToastType("success");
      setAddModalOpen(false);
      await fetchData();
    } catch (error) {
      console.error("Error al agregar el tipo de evento:", error);
      setToastMessage("Error al agregar el tipo de evento.");
      setToastType("error");
    } finally {
      setIsModifyingEntity(false);
      setShowToast(true);
    }
  };

  // modales view
  const openViewModal = (entity) => {
    setSelectedEntity(entity);
    setViewModalOpen(true);
  };

  const openEditModal = (entity) => {
    setSelectedEntity(entity);
    if (entitie === "centros") {
      setEditFormData({
        NOMBRE: entity.NOMBRE,
        DESCRIPCION: entity.DESCRIPCION,
      });
    } else if (entitie === "administradores" || entitie === "clientes") {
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
        CAPACIDAD: entity.CAPACIDAD,
        NOMBRE: entity.NOMBRE,
        DESCRIPCION: entity.DESCRIPCION,
        NUMERO_SALA: entity.NUMERO_SALA,
        PISO: entity.PISO,
        DISPONIBLE: entity.DISPONIBLE,
        PRECIO_BASE_HORA: entity.PRECIO_BASE_HORA,
        ID_CENTRO_EVENTOS: entity.ID_CENTRO_EVENTOS,
        ID_PERSONA: entity.ID_PERSONA,
      });
    } else if (entitie === "tiposServicios") {
      setEditTipoServicioFormData({
        NOMBRE: entity.NOMBRE,
        DESCRIPCION: entity.DESCRIPCION,
        ID_PERSONA: 16,
      });
    } else if (entitie === "tipoEquipo") {
      setEditTipoFormData({
        ID_TIPO_EQUIPO: entity.ID_TIPO_EQUIPO,
        NOMBRE: entity.NOMBRE,
        DESCRIPCION: entity.DESCRIPCION,
        ID_PERSONA: entity.ID_PERSONA,
      });
    } else if (entitie === "servicios") {
      setEditServicioFormData({
        NOMBRE: entity.NOMBRE,
        DESCRIPCION: entity.DESCRIPCION,
        DISPONIBLE: entity.DISPONIBLE,
        PRECIO_UNIDAD_SERVICIO: entity.PRECIO_UNIDAD_SERVICIO,
      });
    } else if (entitie === "equipo") {
      setSelectedEntity(entity);
      setEditModalOpen(true);
    } else if (entitie === "modelosEquipo") {
      setEditModelFormData({
        NOMBRE: entity.NOMBRE,
        DESCRIPCION: entity.DESCRIPCION,
        MARCA: entity.MARCA,
        MODELO: entity.MODELO,
        ID_TIPO_EQUIPO: entity.ID_TIPO_EQUIPO,
        ID_MODELO_EQUIPO: entity.ID_MODELO_EQUIPO
      });
    } else if (entitie === "tiposEventos") {
      setEditTipoEventoFormData({
        NOMBRE: entity.NOMBRE,
        DESCRIPCION: entity.DESCRIPCION,
      });
    }
    setEditModalOpen(true);
  };

  const openDeleteModal = (entity) => {
    setSelectedEntity(entity);
    setDeleteModalOpen(true);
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

  const handleEditTipoServicioChange = (e) => {
    setEditTipoServicioFormData({
      ...EditTipoServicioFormData,
      [e.target.name]: e.target.value,
    });
  };

  const handleEditEquipoChange = (e) => {
    setEditEquipoFormData({
      ...EditEquipoFormData,
      [e.target.name]: e.target.value,
    });
  };

  const handleEditTipoChange = (e) => {
    setEditTipoFormData({
      ...EditTipoEquipoFormData,
      [e.target.name]: e.target.value,
    });
  };
  // Guardar cambios en edición
  const handleEditSave = async (nuevosDatos) => {
    setIsModifyingEntity(true);
    try {
      await updateCentro(SelectedEntity.ID_CENTRO_EVENTOS, nuevosDatos);
      setToastMessage("Centro editado con éxito.");
      setToastType("success");
      setShowToast(true);
      setEditModalOpen(false);
      await fetchData();
    } catch (error) {
      console.error("Error al actualizar centro:", error);
      setToastMessage("Error al editar centro.");
      setToastType("error");
      setShowToast(true);
    } finally {
      setIsModifyingEntity(false);
    }
  };

  const handleAdminEditSave = async (nuevosDatos) => {
    setIsModifyingEntity(true);
    try {
      await updateAdmin(SelectedEntity.ID_PERSONA, nuevosDatos);
      setToastMessage("Administrador editado con éxito.");
      setToastType("success");
      setShowToast(true);
      setEditModalOpen(false);
      await fetchData();
    } catch (error) {
      console.error("Error al actualizar administrador:", error);
      setToastMessage("Error al editar administrador.");
      setToastType("error");
      setShowToast(true);
    } finally {
      setIsModifyingEntity(false);
    }
  };

  const handleClientEditSave = async (nuevosDatos) => {
    setIsModifyingEntity(true);
    try {
      await updateClient(SelectedEntity.ID_PERSONA, nuevosDatos);
      setToastMessage("Cliente editado con éxito.");
      setToastType("success");
      setShowToast(true);
      setEditModalOpen(false);
      await fetchData();
    } catch (error) {
      console.error("Error al actualizar cliente:", error);
      setToastMessage("Error al editar cliente.");
      setToastType("error");
      setShowToast(true);
    } finally {
      setIsModifyingEntity(false);
    }
  };

  const handleSalaEditSave = async (nuevosDatos) => {
    setIsModifyingEntity(true);
    try {
      await updateSala(SelectedEntity.ID_SALA, nuevosDatos);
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
  const handleTipoServicioEditSave = async (nuevosDatos) => {
    setIsModifyingEntity(true);
    try {
      await updateTiposServicios(SelectedEntity.ID_TIPO_SERVICIO, nuevosDatos);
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

  const handleServicioEditSave = async (nuevosDatos) => {
    setIsModifyingEntity(true);
    try {
      console.log("Datos a actualizar desde EntitiesList:", nuevosDatos);
      await updateServicio(SelectedEntity.ID_SERVICIO, nuevosDatos);
      setToastMessage("Servicio editado con éxito.");
      setToastType("success");
      setShowToast(true);
      setEditModalOpen(false);
      await fetchData();
    } catch (error) {
      console.error("Error al actualizar servicio:", error);
      setToastMessage("Error al editar servicio.");
      setToastType("error");
      setShowToast(true);
    } finally {
      setIsModifyingEntity(false);
    }
  };

  const handleEquipoEditSave = async (datosActualizados) => {
    setIsModifyingEntity(true);
    try {
      // Usa el argumento en lugar de 'EditEquipoFormData'
      await updateEquipo(SelectedEntity.ID_EQUIPO_FISICO, datosActualizados);
      setToastMessage("Equipo editado con éxito.");
      setToastType("success");
      setShowToast(true);
      setEditModalOpen(false);
      await fetchData();
    } catch (error) {
      console.error("Error al actualizar el equipo:", error);
      setToastMessage("Error al editar equipo.");
      setToastType("error");
      setShowToast(true);
    } finally {
      setIsModifyingEntity(false);
    }
  };

  const handleTipoEditSave = async (nuevosDatos) => {
    setIsModifyingEntity(true);
    try {
      await updateEquiposTipo(SelectedEntity.ID_TIPO_EQUIPO, nuevosDatos);
      setToastMessage("Tipo de equipo editado con éxito.");
      setToastType("success");
      setShowToast(true);
      setEditModalOpen(false);
      await fetchData();
    } catch (error) {
      console.error("Error al actualizar el equipo:", error);
      setToastMessage("Error al editar equipo.");
      setToastType("error");
      setShowToast(true);
    } finally {
      setIsModifyingEntity(false);
    }
  };

  const handleModelEditSave = async (nuevosDatos) => {
    setIsModifyingEntity(true);
    try {
      await updateModeloEquipo(SelectedEntity.ID_MODELO_EQUIPO, nuevosDatos);
      setToastMessage("Modelo editado con éxito.");
      setToastType("success");
      setShowToast(true);
      setEditModalOpen(false);
      await fetchData();
    } catch (error) {
      console.error("Error al actualizar el modelo:", error);
      setToastMessage("Error al editar el modelo.");
      setToastType("error");
      setShowToast(true);
    } finally {
      setIsModifyingEntity(false);
    }
  };

  const handleTipoEventoEditSave = async (nuevosDatos) => {
    setIsModifyingEntity(true);
    try {
      console.log("Datos a actualizar desde EntitiesList:", nuevosDatos);
      await updateTipoEvento(SelectedEntity.ID_TIPO_EVENTO, nuevosDatos);
      setToastMessage("Tipo de evento editado con éxito.");
      setToastType("success");
      setShowToast(true);
      setEditModalOpen(false);
      await fetchData();
    } catch (error) {
      console.error("Error al actualizar el tipo de evento:", error);
      setToastMessage("Error al editar el tipo de evento.");
      setToastType("error");
      setShowToast(true);
    } finally {
      setIsModifyingEntity(false);
    }
  };

  // Confirmar eliminación
  const handleDeleteConfirm = async () => {
    setIsModifyingEntity(true);
    try {
      if (entitie === "centros") {
        await deleteCentro(SelectedEntity.ID_CENTRO_EVENTOS);
        setToastMessage("Centro eliminado con éxito.");
      } else if (entitie === "administradores") {
        await deleteAdmin(SelectedEntity.ID_PERSONA);
        setToastMessage("Administrador eliminado con éxito.");
      } else if (entitie === "salas") {
        await deleteSala(SelectedEntity.ID_SALA);
        setToastMessage("Sala eliminada con éxito.");
      } else if (entitie == "clientes") {
        await deleteClient(SelectedEntity.ID_PERSONA);
        setToastMessage("Cliente eliminado con éxito.");
      } else if (entitie === "servicios") {
        await deleteServicio(SelectedEntity.ID_SERVICIO);
        setToastMessage("Servicio eliminado con éxito.");
      } else if (entitie === "tiposServicios") {
        await deleteTiposServicios(SelectedEntity.ID_TIPO_SERVICIO);
        setToastMessage("Tipo de Servicio eliminado con éxito.");
      } else if (entitie === "equipo") {
        await deleteEquipo(SelectedEntity.ID_EQUIPO_FISICO);
        setToastMessage("Equipo físico eliminado con éxito.");
      } else if (entitie === "modelosEquipo") {
        await deleteModeloEquipo(SelectedEntity.ID_MODELO_EQUIPO);
        setToastMessage("Modelo de equipo eliminado con éxito.");
      } else if (entitie === "tipoEquipo") {
        await deleteEquiposTipo(SelectedEntity.ID_TIPO_EQUIPO);
        setToastMessage("Tipo de equipo eliminado con éxito.");
      } else if (entitie === "tiposEventos") {
        await deleteTipoEvento(SelectedEntity.ID_TIPO_EVENTO);
        setToastMessage("Tipo de evento eliminado con éxito.");
      } else if (entitie === "reservaClientes") {
        await deleteReservaHistorial(SelectedEntity.ID_RESERVACION);
        setToastMessage("Reserva eliminada con éxito.");
      }

      setToastType("success");
      setShowToast(true);
      setDeleteModalOpen(false);
      await fetchData();
    } catch (error) {
      console.error("Error al eliminar:", error);
      setToastMessage("Error al eliminar entidad.");
      setToastType("error");
      setShowToast(true);
    } finally {
      setIsModifyingEntity(false);
    }
  };

  // Funcion para procesar el filtrado para admin
  const handleAdminFilterChange = async (selectedOption) => {
    setLoading(true);
    setCurrentPage(1);

    try {
      const filterValue = selectedOption.value || selectedOption;
      const data = await filtrarAdministradores(filterValue);
      mapAndSetAdmins(data);
    } catch (error) {
      console.error("Error al filtrar:", error);
      setToastMessage("Error al aplicar el filtro.");
      setToastType("error");
      setShowToast(true);
    } finally {
      setLoading(false);
    }
  };

  // Función para procesar el filtrado para cliente
  const handleClientFilterChange = async (selectedOption) => {
    setLoading(true);
    setCurrentPage(1);

    try {
      const filterValue = selectedOption.value || selectedOption;
      const data = await filtrarClientes(filterValue);
      mapAndSetClients(data);
    } catch (error) {
      console.error("Error al filtrar:", error);
      setToastMessage("Error al aplicar el filtro.");
      setToastType("error");
      setShowToast(true);
    } finally {
      setLoading(false);
    }
  };

  // Funcion para procesar el filtrado para salas
  const handleSalaFilterChange = async (selectedOption) => {
    setLoading(true);
    setCurrentPage(1);

    try {
      const filterValue = selectedOption.value || selectedOption;
      const data = await filtrarSalas(filterValue);
      mapAndSetSalas(data);
    } catch (error) {
      console.error("Error al filtrar:", error);
      setToastMessage("Error al aplicar el filtro.");
      setToastType("error");
      setShowToast(true);
    } finally {
      setLoading(false);
    }
  };

  // Funcion para procesar el filtrado para tipos de servicios
  const handleEquipoFilterChange = async (selectedOption) => {
    setLoading(true);
    setCurrentPage(1);

    try {
      const filterValue = selectedOption.value || selectedOption;
      const data = await filtrarEquipos(filterValue);
      mapAndSetEquipo(data);
    } catch (error) {
      console.error("Error al filtrar:", error);
      setToastMessage("Error al aplicar el filtro.");
      setToastType("error");
      setShowToast(true);
    } finally {
      setLoading(false);
    }
  };

  const handleServiciosFilterChange = async (selectedOption) => {
    setLoading(true);
    setCurrentPage(1);

    try {
      const filterValue = selectedOption.value || selectedOption;
      const data = await filtrarServicios(filterValue);
      mapAndSetServicios(data);
    } catch (error) {
      console.error("Error al filtrar:", error);
      setToastMessage("Error al aplicar el filtro.");
      setToastType("error");
      setShowToast(true);
    } finally {
      setLoading(false);
    }
  };

  const handleCentrosFilterChange = async (selectedOption) => {
    setLoading(true);
    setCurrentPage(1);

    try {
      const filterValue = selectedOption.value || selectedOption;
      const data = await filtrarCentros(filterValue);
      mapAndSetCentros(data);
    } catch (error) {
      console.error("Error al filtrar:", error);
      setToastMessage("Error al aplicar el filtro.");
      setToastType("error");
      setShowToast(true);
    } finally {
      setLoading(false);
    }
  };

  // Funcion para procesar el filtrado para tipos de servicios
  const handleTipoServicioFilterChange = async (selectedOption) => {
    setLoading(true);
    setCurrentPage(1);

    try {
      const filterValue = selectedOption.value || selectedOption;
      const data = await filtrarTiposServicios(filterValue);
      mapAndSetTiposServicios(data);
    } catch (error) {
      console.error("Error al filtrar:", error);
      setToastMessage("Error al aplicar el filtro.");
      setToastType("error");
      setShowToast(true);
    } finally {
      setLoading(false);
    }
  };

  // Función para procesar el filtrado por tipo de equipo
  const handleTipoFilterChange = async (selectedOption) => {
    setLoading(true);
    setCurrentPage(1);

    try {
      const filterValue = selectedOption.value || selectedOption;
      const data = await filtrarEquiposTipo(filterValue);
      mapAndSetTipo(data);
    } catch (error) {
      console.error("Error al filtrar:", error);
      setToastMessage("Error al aplicar el filtro.");
      setToastType("error");
      setShowToast(true);
    } finally {
      setLoading(false);
    }
  };

  // Función para procesar el filtrado por modelo de equipo
  const handleModeloFilterChange = async (selectedOption) => {
    setLoading(true);
    setCurrentPage(1);

    try {
      const filterValue = selectedOption.value || selectedOption;
      const data = await filtrarModelosEquipo(filterValue);
      mapAndSetModelosEquipo(data);
    } catch (error) {
      console.error("Error al filtrar:", error);
      setToastMessage("Error al aplicar el filtro.");
      setToastType("error");
      setShowToast(true);
    } finally {
      setLoading(false);
    }
  };

  const handleTipoEventoFilterChange = async (selectedOption) => {
    setLoading(true);
    setCurrentPage(1);

    try {
      const filterValue = selectedOption.value || selectedOption;
      const data = await filtrarTiposEventos(filterValue);
      mapAndSetTiposEventos(data);
    } catch (error) {
      console.error("Error al filtrar:", error);
      setToastMessage("Error al aplicar el filtro.");
      setToastType("error");
      setShowToast(true);
    } finally {
      setLoading(false);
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

  const handleTipoDeleteConfirm = async () => {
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
      <div className="entity-list-header mt-4 mb-4">
        <div className="title-and-controls">
          <h2 className="entity-title">{title}</h2>

          {(entitie !== "clientes" && entitie !== "reservaClientes") && (
            <button className="btn-add" onClick={() => setAddModalOpen(true)}>
              Agregar
            </button>
          )}


          {["administradores", "clientes", "salas", "tiposServicios", "servicios", "centros", "tipoEquipo", "equipo", "modelosEquipo", "tiposEventos"].includes(entitie) && (
            <DropdownFilter
              options={
                entitie === "clientes" ? filterOptionsClient :
                  entitie === "modelosEquipo" ? filterOptionsModelos :
                    filterOptions
              }
              onSelect={
                entitie === "administradores" ? handleAdminFilterChange :
                  entitie === "clientes" ? handleClientFilterChange :
                    entitie === "salas" ? handleSalaFilterChange :
                      entitie === "tiposServicios" ? handleTipoServicioFilterChange :
                        entitie === "servicios" ? handleServiciosFilterChange :
                          entitie === "centros" ? handleCentrosFilterChange :
                            entitie === "tipoEquipo" ? handleTipoFilterChange :
                              entitie === "equipo" ? handleEquipoFilterChange :
                                entitie === "modelosEquipo" ? handleModeloFilterChange :
                                  entitie === "tiposEventos" ? handleTipoEventoFilterChange :
                                    () => { }
              }
            />
          )}
        </div>


        {entitie !== "reservaClientes" && (
          <SearchBar
            onSearch={handleSearch}
            placeholder={
              entitie === "tiposServicios"
                ? "Buscar tipo de servicio..."
                : entitie === "modelosEquipo"
                  ? "Buscar modelo de equipo..."
                  : entitie === "tipoEquipo"
                    ? "Buscar tipo de equipo..."
                    : `Buscar ${entitie}...`
            }
          />
        )}

      </div>



      {loading ? (
        <div className="description-message">
          Cargando datos... <Loading />
        </div>
      ) : entities.length === 0 ? (
        <div className="description-message">
          {entitie == "modelosEquipo"
            ? "No hay modelos disponibles."
            : entitie == "tiposServicios"
              ? "No hay tipos de servicios disponibles."
              : entitie == "tipoEquipo"
                ? "No hay tipos de equipos disponibles."
                : `No hay ${entitie} disponibles.`
          }
        </div>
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
              onClick={() =>
                setCurrentPage((p) => Math.min(p + 1, totalPages))
              }
              disabled={currentPage === totalPages}
            >
              Siguiente →
            </button>
          </div>
        </>
      )}

      {/* Modales de edición */}
      {EditModalOpen && entitie === "centros" && (
        <EditCentroModal
          formData={EditFormData}
          onSave={handleEditSave}
          onClose={() => setEditModalOpen(false)}
          isLoading={isModifyingEntity}
        />
      )}
      {EditModalOpen && (entitie === "administradores" || entitie === "clientes") &&
        (
          <EditAdminModal2
            formData={EditAdminFormData}
            onChange={handleEditAdminChange}
            onSave={entitie === "administradores" ? handleAdminEditSave : handleClientEditSave}
            onClose={() => setEditModalOpen(false)}
            isLoading={isModifyingEntity}
          />
        )}
      {EditModalOpen && entitie === "salas" && (
        <EditSalaModal
          formData={EditSalaFormData}
          onSave={handleSalaEditSave}
          onClose={() => setEditModalOpen(false)}
          isLoading={isModifyingEntity}
        />
      )}

      {EditModalOpen && entitie === "tiposServicios" && (
        <EditTipoServicioModal
          formData={EditTipoServicioFormData}
          onSave={handleTipoServicioEditSave}
          onClose={() => setEditModalOpen(false)}
          isLoading={isModifyingEntity}
        />
      )}

      {EditModalOpen && entitie === "servicios" && (
        <EditServicioModal
          formData={EditServicioFormData}
          onSave={handleServicioEditSave}
          onClose={() => setEditModalOpen(false)}
          isLoading={isModifyingEntity}
        />
      )}

      {EditModalOpen && entitie === "tiposEventos" && (
        <EditTipoEventoModal
          formData={EditTipoEventoFormData}
          onSave={handleTipoEventoEditSave}
          onClose={() => setEditModalOpen(false)}
          isLoading={isModifyingEntity}
        />
      )}

      {EditModalOpen && entitie === "tipoEquipo" && (
        <EditTipoModal
          formData={EditTipoEquipoFormData}
          onSave={handleTipoEditSave}
          onClose={() => setEditModalOpen(false)}
          isLoading={isModifyingEntity}
        />
      )}

      {EditModalOpen && entitie === "equipo" && (
        <EditEquipoModal
          entity={SelectedEntity}
          onSave={handleEquipoEditSave}
          onClose={() => setEditModalOpen(false)}
          isLoading={isModifyingEntity}
        />
      )}

      {EditModalOpen && entitie === "modelosEquipo" && (
        <EditModelModal
          formData={EditModelFormData}
          onSave={handleModelEditSave}
          onClose={() => setEditModalOpen(false)}
          isLoading={isModifyingEntity}
          typesEquipMap={tiposMap}
        />
      )}

      {/* Modales de eliminación */}
      {DeleteModalOpen && entitie === "centros" && (
        <DeleteCentroModal
          onClose={() => setDeleteModalOpen(false)}
          onConfirm={handleDeleteConfirm}
          isLoading={isModifyingEntity}
        />
      )}
      {DeleteModalOpen && (entitie === "administradores" || entitie == "clientes") && (
        <DeleteAdminModal
          onClose={() => setDeleteModalOpen(false)}
          onConfirm={handleDeleteConfirm}
          isLoading={isModifyingEntity}
          entity={entitie}
        />
      )}
      {DeleteModalOpen && entitie === "salas" && (
        <DeleteSalaModal
          onClose={() => setDeleteModalOpen(false)}
          onConfirm={handleSalaDeleteConfirm}
          isLoading={isModifyingEntity}
        />
      )}
      {DeleteModalOpen && entitie === "servicios" && (
        <DeleteServicioModal
          onClose={() => setDeleteModalOpen(false)}
          onConfirm={handleDeleteConfirm}
          isLoading={isModifyingEntity}
        />
      )}
      {DeleteModalOpen && entitie === "tiposEventos" && (
        <DeleteTipoEventoModal
          onClose={() => setDeleteModalOpen(false)}
          onConfirm={handleDeleteConfirm}
          isLoading={isModifyingEntity}
        />
      )}
      {DeleteModalOpen && entitie === "equipo" && (
        <DeleteEquipoModal
          onClose={() => setDeleteModalOpen(false)}
          onConfirm={handleDeleteConfirm}
          isLoading={isModifyingEntity}
        />
      )}
      {DeleteModalOpen && entitie === "modelosEquipo" && (
        <DeleteModelModal
          onClose={() => setDeleteModalOpen(false)}
          onConfirm={handleDeleteConfirm}
          isLoading={isModifyingEntity}
        />
      )}
      {DeleteModalOpen && entitie === "tipoEquipo" && (
        <DeleteTipoModal
          onClose={() => setDeleteModalOpen(false)}
          onConfirm={handleDeleteConfirm}
          isLoading={isModifyingEntity}
        />
      )}
      {DeleteModalOpen && entitie === "tiposServicios" && (
        <DeleteTipoServicioModal
          onClose={() => setDeleteModalOpen(false)}
          onConfirm={handleDeleteConfirm}
          isLoading={isModifyingEntity}
        />
      )}
      {DeleteModalOpen && entitie === "reservaClientes" && (
        <EliminarReservaModal
          onClose={() => setDeleteModalOpen(false)}
          onConfirm={handleDeleteConfirm}
          isLoading={isModifyingEntity}
        />
      )}

      {/* Modales de creación */}
      {AddModalOpen && entitie === "salas" && (
        <AddSalaModal
          onClose={() => setAddModalOpen(false)}
          onCreate={handleCrearSala}
          isLoading={isModifyingEntity}
        />
      )}

      {AddModalOpen && entitie === "servicios" && (
        <AddServicioModal
          onClose={() => setAddModalOpen(false)}
          onCreate={handleCrearServicio}
          isLoading={isModifyingEntity}
        />
      )}

      {AddModalOpen && entitie === "tiposEventos" && (
        <AddTipoEventoModal
          onClose={() => setAddModalOpen(false)}
          onCreate={handleCrearTipoEvento}
          isLoading={isModifyingEntity}
        />
      )}

      {AddModalOpen && entitie === "modelosEquipo" && (
        <AddModelModal
          onClose={() => setAddModalOpen(false)}
          onCreate={handleCrearModelo}
          isLoading={isModifyingEntity}
          typesEquipMap={tiposMap}
        />
      )}

      {AddModalOpen && entitie === "tiposServicios" && (
        <AddTipoServicioModal
          onClose={() => setAddModalOpen(false)}
          onCreate={handleCrearTipoServicio}
          isLoading={isModifyingEntity}
        />
      )}

      {AddModalOpen && entitie === "centros" && (
        <AddCentroModal
          onClose={() => setAddModalOpen(false)}
          onCreate={handleCrearCentro}
          isLoading={isModifyingEntity}
        />
      )}

      {AddModalOpen && entitie === "equipo" && (
        <AddEquipoModal
          onClose={() => setAddModalOpen(false)}
          onCreate={handleCrearEquipo}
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

      {AddModalOpen && entitie === "tipoEquipo" && (
        <AddTipoModal
          onClose={() => setAddModalOpen(false)}
          onCreate={handleCrearTipo}
          isLoading={isModifyingEntity}
        />
      )}

      {/* Modales de visualización */}
      {ViewModalOpen && SelectedEntity && entitie === "tiposServicios" && (
        <ViewTipoServicioModal
          entity={SelectedEntity}
          onClose={() => setViewModalOpen(false)}
        />
      )}

      {ViewModalOpen && SelectedEntity && entitie === "servicios" && (
        <ViewServicioModal
          entity={SelectedEntity}
          onClose={() => setViewModalOpen(false)}
        />
      )}

      {ViewModalOpen && SelectedEntity && entitie === "tiposEventos" && (
        <ViewTipoEventoModal
          entity={SelectedEntity}
          onClose={() => setViewModalOpen(false)}
        />
      )}

      {ViewModalOpen && SelectedEntity && entitie === "centros" && (
        <ViewCentroModal
          entity={SelectedEntity}
          onClose={() => setViewModalOpen(false)}
        />
      )}
      {ViewModalOpen && (entitie === "administradores" || entitie === "clientes") && (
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

      {ViewModalOpen && SelectedEntity && entitie === "equipo" && (
        <ViewEquipoModal
          entity={SelectedEntity}
          onClose={() => setViewModalOpen(false)}
        />
      )}

      {ViewModalOpen && SelectedEntity && entitie === "tipoEquipo" && (
        <ViewTipoModal
          entity={SelectedEntity}
          onClose={() => setViewModalOpen(false)}
        />
      )}

      {ViewModalOpen && SelectedEntity && entitie === "modelosEquipo" && (
        <ViewModelModal
          entity={SelectedEntity}
          onClose={() => setViewModalOpen(false)}
        />
      )}

      {ViewModalOpen && SelectedEntity && entitie === "reservaClientes" && (
        <ViewHistoriaReservaModal
          entity={SelectedEntity}
          onClose={() => setViewModalOpen(false)}
          rooms={salasMap.get(SelectedEntity.id) || []}
          services={serviciosMap.get(SelectedEntity.id) || []}
        />
      )}

      {/* Toast de notificaciones */}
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
