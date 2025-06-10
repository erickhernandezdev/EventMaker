import oracledb from "oracledb";
import { getConnection, executeQuery } from "../config/databaseConfig.js";
import bcrypt from "bcrypt";

// Función que obtiene todas las personas administradoras de la base de datos
export async function getAdminsModel() {
  // Se establece conexión con la base de datos
  const connection = await getConnection();
  
  // Consulta SQL. Seleccionar todos los admins activos.
  const query = "SELECT * FROM PERSONAS WHERE ID_ROL_USUARIO = 'A' AND ESTADO = 'A'";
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
    console.log("No se encontraron Admins en la base de datos.");
    return [];
  }
}

// Función que busca administradores por nombre, apellido o correo
export async function searchAdminsModel(q) {
  const connection = await getConnection();

  const plsql = `
    DECLARE
      c_result SYS_REFCURSOR;
    BEGIN
      OPEN c_result FOR
        SELECT *
        FROM PERSONAS
        WHERE ID_ROL_USUARIO = 'A'
          AND (
            LOWER(PRIMER_NOMBRE)       LIKE '%' || :q || '%'
            OR LOWER(PRIMER_APELLIDO)  LIKE '%' || :q || '%'
            OR LOWER(CORREO_ELECTRONICO) LIKE '%' || :q || '%'
          )
        ORDER BY ID_PERSONA;

      :cursor := c_result;
    END;
  `;

  const binds = {
    q,
    cursor: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT }
  };

  try {
    const result = await connection.execute(plsql, binds, { outFormat: oracledb.OUT_FORMAT_OBJECT });

    const resultSet = result.outBinds.cursor;
    const rows = await resultSet.getRows();
    await resultSet.close();

    return rows;
  } catch (err) {
    console.error("Error en PL/SQL:", err);
    throw new Error("Error al ejecutar bloque PL/SQL.");
  } finally {
    await connection.close();
  }
}

// Funcion que filtra segun el estado recibido como parametro. El manejo de parametros y el filtrado como tal sera realizado en PL/SQL.
export async function searchAdminsByFilterModel(filtro) {
    // --- 
  console.log(`[Modelo] Filtro recibido para la consulta: '${filtro}'`);

  const connection = await getConnection();

  const binds = {
    filtro,
    result: { type: oracledb.CURSOR, dir: oracledb.BIND_OUT },
  };

  const plsql = `
    DECLARE
      sql_query CLOB;
    BEGIN
      IF :filtro = 'AZ' THEN
        OPEN :result FOR
          SELECT * FROM PERSONAS
          WHERE ID_ROL_USUARIO = 'A'
            AND ESTADO = 'A'
          ORDER BY PRIMER_NOMBRE ASC;

      ELSIF :filtro = 'ZA' THEN
        OPEN :result FOR
          SELECT * FROM PERSONAS
          WHERE ID_ROL_USUARIO = 'A'
            AND ESTADO = 'A'
          ORDER BY PRIMER_NOMBRE DESC;

      ELSIF :filtro = 'INACTIVOS' THEN
        OPEN :result FOR
          SELECT * FROM PERSONAS
          WHERE ID_ROL_USUARIO = 'A'
            AND ESTADO = 'I'
          ORDER BY PRIMER_NOMBRE ASC;

      ELSE
        -- Si el filtro no es válido, retornar vacía
        OPEN :result FOR SELECT * FROM PERSONAS WHERE 1 = 0;
      END IF;
    END;
  `;

  try {
    const result = await connection.execute(plsql, binds, {
      outFormat: oracledb.OUT_FORMAT_OBJECT,
    });

    const resultSet = result.outBinds.result;
    const rows = await resultSet.getRows();

        // --- 
    console.log(`[Modelo] La consulta PL/SQL para el filtro '${filtro}' devolvió ${rows.length} filas.`);

    await resultSet.close();
    return rows;
  } catch (error) {
    console.error("Error al ejecutar PL/SQL para filtro:", error);
    throw new Error("Error al filtrar administradores modelo.");
  } finally {
    await connection.close();
  }
}


// Función que agrega un nuevo Admin a la base de datos
export async function addAdminModel(datosAdmin) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();

  // Verificamos si ya existe un usuario con el mismo correo
  const checkQuery = `SELECT COUNT(*) AS TOTAL FROM PERSONAS WHERE CORREO_ELECTRONICO = :1`;
  const checkResult = await connection.execute(checkQuery, [datosAdmin.CORREO_ELECTRONICO]);

  const total = checkResult.rows[0][0];
  if (total > 0) {
    await connection.close();
    throw new Error("Ya existe una persona registrada con ese correo electrónico.");
  }

  // Consulta SQL que queremos ejecutar
  const query = `
    INSERT INTO PERSONAS (CORREO_ELECTRONICO, HASH_CONTRASENA, PRIMER_NOMBRE, 
    SEGUNDO_NOMBRE, PRIMER_APELLIDO, SEGUNDO_APELLIDO, DOCUMENTO_IDENTIDAD, 
    FECHA_NACIMIENTO, TELEFONO_CONTACTO, DIRECCION_RESIDENCIA, FECHA_REGISTRO, 
    ESTADO, ID_ROL_USUARIO)
    VALUES (:1, :2, :3, :4, :5, :6, :7, :8, :9, :10, :11, :12, :13)
  `;

  // Asegúrate de convertir las fechas de string ISO a objetos Date
  const fechaNacimiento = new Date(datosAdmin.FECHA_NACIMIENTO);
  const fechaRegistro = new Date(datosAdmin.FECHA_REGISTRO);
  const hashedPassword = await bcrypt.hash(datosAdmin.HASH_CONTRASENA, 10);

  // Aquí pasamos los valores que se reciben desde el frontend
  const params = [
    datosAdmin.CORREO_ELECTRONICO,
    hashedPassword,
    datosAdmin.PRIMER_NOMBRE,
    datosAdmin.SEGUNDO_NOMBRE,
    datosAdmin.PRIMER_APELLIDO,
    datosAdmin.SEGUNDO_APELLIDO,
    datosAdmin.DOCUMENTO_IDENTIDAD,
    fechaNacimiento,
    datosAdmin.TELEFONO_CONTACTO,
    datosAdmin.DIRECCION_RESIDENCIA,
    fechaRegistro,
    datosAdmin.ESTADO,
    datosAdmin.ID_ROL_USUARIO,
  ];

  console.log("LLEGO LA SOLICITUD query");
  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  await executeQuery(query, params);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Retornamos un mensaje que indica que la inserción fue ejecutada
  return { message: "Admin agregado correctamente" };
}

// Función que actualiza un Admin en la base de datos
export async function updateAdminModel(idAdmin, nuevosDatos) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();

  // Consulta SQL de actualización usando el ID del Admin
  const query = `
    UPDATE PERSONAS
    SET CORREO_ELECTRONICO = :1, 
    PRIMER_NOMBRE = :2,
    SEGUNDO_NOMBRE = :3,
    PRIMER_APELLIDO = :4,
    SEGUNDO_APELLIDO = :5,
    DOCUMENTO_IDENTIDAD = :6,
    FECHA_NACIMIENTO = :7,
    TELEFONO_CONTACTO = :8,
    DIRECCION_RESIDENCIA = :9,
    FECHA_REGISTRO = :10,
    ESTADO = :11,
    ID_ROL_USUARIO = :12 
    WHERE ID_PERSONA = :13
  `;

  const fechaNacimiento = new Date(nuevosDatos.FECHA_NACIMIENTO);
  const fechaRegistro = new Date(nuevosDatos.FECHA_REGISTRO);

  // Aquí pasamos los nuevos datos que se reciben desde el frontend
  const values= [
    nuevosDatos.CORREO_ELECTRONICO,
    nuevosDatos.PRIMER_NOMBRE,
    nuevosDatos.SEGUNDO_NOMBRE,
    nuevosDatos.PRIMER_APELLIDO,
    nuevosDatos.SEGUNDO_APELLIDO,
    nuevosDatos.DOCUMENTO_IDENTIDAD,
    fechaNacimiento,
    nuevosDatos.TELEFONO_CONTACTO,
    nuevosDatos.DIRECCION_RESIDENCIA,
    fechaRegistro,
    nuevosDatos.ESTADO,
    nuevosDatos.ID_ROL_USUARIO,
    idAdmin,
  ];

  // 'executeQuery' se encarga de enviar la consulta a la base de datos
  await executeQuery(query, values);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Retornamos un mensaje que indica que la actualización fue ejecutada
  return { message: "Admin modificado correctamente" };
}

// Función que elimina un Admin de la base de datos
export async function deleteAdminModel(idAdmin) {
  // Se establece conexión con la base de datos
  const connection = await getConnection();

  console.log("Valor de ID Admin:", idAdmin);

  // Actualizar el estado usando el ID del Admin
  const query = "UPDATE PERSONAS SET ESTADO = 'I' WHERE ID_PERSONA = :1";
  // Aquí pasamos el ID del Admin que se recibe desde el frontend
  const values = [idAdmin];

  // Se ejecuta la consulta con el parámetro que se pasa desde el frontend
  await executeQuery(query, values);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Retornamos un mensaje que indica que la eliminación fue ejecutada
  return { mensaje: `Admin con ID ${idAdmin} eliminado correctamente.` };
}
