import oracledb from "oracledb";
import { getConnection, executeQuery } from "../config/databaseConfig.js";
import bcrypt from "bcrypt";

// Función que obtiene todas las personas administradoras de la base de datos
export async function getEquiposModel() {
  // Se establece conexión con la base de datos
  const connection = await getConnection();
  
  // Consulta SQL. Seleccionar todos los admins activos.
  const query = "SELECT * FROM EQUIPOS_FISICOS WHERE DISPONIBLE = 1";
  console.log("LLEGO LA SOLICITUD");
  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  const result = await executeQuery(query);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Si la consulta devuelve resultados, los retornamos
  // Si no, retornamos un mensaje indicando que no se encontraron resultados
  if (result && result.length > 0) {
    return result;
  } else {
    console.log("No se encontraron Equipos en la base de datos.");
    return [];
  }
}

// Función que busca administradores por nombre, apellido o correo
// Se comunica con una función PL/SQL en un paquete Oracle (PKG_ADMINISTRADORES.BUSCAR_ADMINISTRADORES)
export async function searchEquipoModel(q) {
  const connection = await getConnection();
  
  // Prepara el término de búsqueda para usar con LIKE, añadiendo wildcards
  // y convirtiéndolo a minúsculas para una búsqueda case-insensitive.
  const searchTerm = `%${q.toLowerCase()}%`;
  
  // Consulta SQL para buscar en la tabla de equipos físicos.
  // Se usa LOWER() en la columna para que la comparación no sea sensible a mayúsculas/minúsculas.
  const query = `
    SELECT * FROM EQUIPOS_FISICOS 
    WHERE LOWER(SERIE_DISPOSITIVO) LIKE :searchTerm
  `;

  try {
    const result = await executeQuery(query, { searchTerm: searchTerm });
    return result; // Devuelve el array de resultados directamente.
  } catch (err) {
    console.error("Error en searchEquipoModel:", err);
    throw new Error("Error al buscar equipos.");
  } finally {
    if (connection) {
      await connection.close();
    }
  }
}

// Funcion que filtra segun el estado recibido como parametro. Utiliza un procedimiento PL/SQL.
export async function searchEquipoByFilterModel(filtro) {
  const connection = await getConnection();
  // La consulta base ahora incluye el filtro de disponibles que es común para AZ y ZA
  let query = 'SELECT * FROM EQUIPOS_FISICOS';
  let hasWhereClause = false;

  // Se construye la consulta dinámicamente según el filtro seleccionado.
  switch (filtro.toUpperCase()) {
    case 'AZ':
      // Correcto: Primero se filtra con WHERE, luego se ordena con ORDER BY
      query += ' WHERE DISPONIBLE = 1 ORDER BY SERIE_DISPOSITIVO ASC';
      break;
    case 'ZA':
      // Correcto: Primero se filtra con WHERE, luego se ordena con ORDER BY
      query += ' WHERE DISPONIBLE = 1 ORDER BY SERIE_DISPOSITIVO DESC';
      break;
    case 'INACTIVOS':
      // Filtra por los no disponibles (o inactivos, según tu lógica)
      query += ' WHERE DISPONIBLE = 0';
      break;
    default:
      // Si no se especifica un filtro válido, se devuelve la lista sin un orden específico.
      break;
  }

  try {
    const result = await executeQuery(query);
    return result;
  } catch (error) {
    console.error("Error en searchEquipoByFilterModel:", error);
    throw new Error("Error al filtrar equipos.");
  } finally {
    if (connection) {
      await connection.close();
    }
  }
}

// Función que agrega un nuevo Admin a la base de datos
export async function addEquipoModel(datosEquipo) {
  let connection;

  try {
    // Conexión con la base de datos
    connection = await getConnection();

    // Consulta SQL para insertar un equipo físico
    const query = `
      INSERT INTO EQUIPOS_FISICOS (
        SERIE_DISPOSITIVO,
        DISPONIBLE,
        PARA_SERVICIO,
        ID_CENTRO_EVENTOS,
        ID_SALA,
        ID_PERSONA,
        ID_MODELO_EQUIPO
      ) VALUES (:1, :2, :3, :4, :5, :6, :7)
    `;

    // Preparar parámetros para la consulta
    const params = [
      datosEquipo.SERIE_DISPOSITIVO,
      datosEquipo.DISPONIBLE,
      datosEquipo.PARA_SERVICIO,
      datosEquipo.ID_CENTRO_EVENTOS,
      datosEquipo.ID_SALA,
      datosEquipo.ID_PERSONA,
      datosEquipo.ID_MODELO_EQUIPO,
    ];

    // Ejecutar consulta
    await executeQuery(query, params);

    return { message: "Equipo físico agregado correctamente" };
  } catch (error) {
    console.error("Error agregando equipo físico:", error);
    return { error: "No se pudo agregar el equipo físico. Intente de nuevo." };
  } finally {
    if (connection) {
      await connection.close();
    }
  }
}

// Función que actualiza un equipo físico en la base de datos
export async function updateEquipoModel(idEquipo, nuevosDatos) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();

  // Consulta SQL de actualización usando el ID del equipo
  const query = `
    UPDATE EQUIPOS_FISICOS
    SET
      SERIE_DISPOSITIVO = :1,
      DISPONIBLE = :2,
      PARA_SERVICIO = :3,
      ID_CENTRO_EVENTOS = :4,
      ID_SALA = :5,
      ID_PERSONA = :6,
      ID_MODELO_EQUIPO = :7
    WHERE ID_EQUIPO_FISICO = :8
  `;

  // Valores que se pasan para actualizar
  const values = [
    nuevosDatos.SERIE_DISPOSITIVO,
    nuevosDatos.DISPONIBLE,
    nuevosDatos.PARA_SERVICIO,
    nuevosDatos.ID_CENTRO_EVENTOS,
    nuevosDatos.ID_SALA,
    nuevosDatos.ID_PERSONA,
    nuevosDatos.ID_MODELO_EQUIPO,
    idEquipo,
  ];

  try {
    // Ejecutar la consulta
    await executeQuery(query, values);
  } finally {
    // Cerrar conexión siempre
    await connection.close();
  }

  return { message: "Equipo físico modificado correctamente" };
}

// Función que elimina un Admin de la base de datos
export async function deleteEquipoModel(idEquipo) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();

  console.log("Valor de ID EQUIPO:", idEquipo);

  // Actualizar el estado usando el ID del Admin
  const query = "UPDATE EQUIPOS_FISICOS SET DISPONIBLE = 0 WHERE ID_EQUIPO_FISICO = :1";
  // Aquí pasamos el ID del Admin que se recibe desde el frontend
  const values = [idEquipo];

  // Se ejecuta la consulta con el parámetro que se pasa desde el frontend
  await executeQuery(query, values);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Retornamos un mensaje que indica que la eliminación fue ejecutada
  return { mensaje: `EQuipo con ID ${idEquipo} eliminado correctamente.` };
}
