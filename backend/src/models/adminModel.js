import { getConnection, executeQuery } from "../config/databaseConfig.js";

// Función que obtiene todas las personas administradoras de la base de datos
export async function getAdminsModel() {
  // Se establece conexión con la base de datos
  const connection = await getConnection();
  
  // Consulta SQL que queremos ejecutar
  const query = "SELECT * FROM PERSONAS WHERE ID_ROL_USUARIO = 'A'";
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

  // Aquí pasamos los valores que se reciben desde el frontend
  const params = [
    datosAdmin.CORREO_ELECTRONICO,
    datosAdmin.HASH_CONTRASENA,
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
    HASH_CONTRASENA = :2,
    PRIMER_NOMBRE = :3,
    SEGUNDO_NOMBRE = :4,
    PRIMER_APELLIDO = :5,
    SEGUNDO_APELLIDO = :6,
    DOCUMENTO_IDENTIDAD = :7,
    FECHA_NACIMIENTO = :8,
    TELEFONO_CONTACTO = :9,
    DIRECCION_RESIDENCIA = :10,
    FECHA_REGISTRO = :11,
    ESTADO = :12,
    ID_ROL_USUARIO = :13 
    WHERE ID_PERSONA = :14
  `;

  const fechaNacimiento = new Date(nuevosDatos.FECHA_NACIMIENTO);
  const fechaRegistro = new Date(nuevosDatos.FECHA_REGISTRO);

  // Aquí pasamos los nuevos datos que se reciben desde el frontend
  const values= [
    nuevosDatos.CORREO_ELECTRONICO,
    nuevosDatos.HASH_CONTRASENA,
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
    nuevosDatos.ID_PERSONA,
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

  // Consulta SQL de eliminación usando el ID del Admin
  const query = "DELETE FROM PERSONAS WHERE ID_PERSONA = :1";
  // Aquí pasamos el ID del Admin que se recibe desde el frontend
  const values = [idAdmin];

  // Se ejecuta la consulta con el parámetro que se pasa desde el frontend
  await executeQuery(query, values);

  // Se cierra la conexión con la base de datos
  await connection.close();

  // Retornamos un mensaje que indica que la eliminación fue ejecutada
  return { mensaje: `Admin con ID ${idAdmin} eliminado correctamente.` };
}
