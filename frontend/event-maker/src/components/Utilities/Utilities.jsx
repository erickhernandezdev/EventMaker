// Función que se utiliza para formatear las fechas a formato yyyy-mm-dd
// Se utiliza para que los campos de tipo 'date' de los formularios funcionen correctamente
export function formatDateFromStr(dateParam) {
  const date = new Date(dateParam);
  const day = String(date.getUTCDate()).padStart(2, '0');
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const year = date.getUTCFullYear();
  return `${year}-${month}-${day}`;
}

// Función que se utiliza para formatear las fechas al formato requerido por el aPI
export function formatDateAPI(date) {
  const [year, month, day] = date.split('-');
  return `${day}-${month}-${year}`; // ejemplo: 28/05/2000
};

// Función que se utiliza para formatear las fechas con formato dd-mm-yyyy
export function formatDateSlash(date) {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0'); // los meses empiezan en 0
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};
