// Función auxiliar para obtener la fecha en formato YYYY-MM-DD sin convertir a UTC
function obtenerFechaISO(dateString) {
  console.log("Fecha antes de modificar", dateString);
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  console.log("Fecha después de modificar", date);
  return `${year}-${month}-${day}`;
}

// Función auxiliar para calcular las horas entre dos fechas
function calcularHoras(inicio, final) {
  return (final - inicio) / (1000 * 60 * 60);
}

// Función auxiliar para generar bloques de horas de 1 en 1
function generarBloquesHorarios(inicioHora, finHora) {
  const bloques = [];
  for (let h = inicioHora; h < finHora; h++) {
    bloques.push(`${h.toString().padStart(2, '0')}:00`);
  }
  return bloques;
}

// Función que calcula la cantidad de horas que una sala está ocupada por día
function agruparHorasOcupadasPorFecha(ocupacion) {
  return ocupacion.reduce((acc, reserva) => {
    const fecha = obtenerFechaISO(reserva.FECHA_HORA_INICIO);
    const inicio = new Date(reserva.FECHA_HORA_INICIO);
    const final = new Date(reserva.FECHA_HORA_FINAL);
    const horasOcupadas = calcularHoras(inicio, final);
    if (!acc[fecha]) acc[fecha] = 0;
    acc[fecha] += horasOcupadas;

    return acc;
  }, {});
}

// Función que calcula la cantidad de horas ocupadas y disponibles por día
export function calcularDisponibilidadPorDia(ocupacion, horasPorDia = 16) {
  const agrupado = agruparHorasOcupadasPorFecha(ocupacion);
  return Object.entries(agrupado).map(([fecha, horasOcupadas]) => ({
    fecha,
    horas_ocupadas: horasOcupadas,
    horas_disponibles: Math.max(0, horasPorDia - horasOcupadas),
  }));
}

// Función que calcula las horas disponibles para una fecha
export function obtenerHorasDisponiblesPorDia(ocupacion, horaInicioDia = 7, horaFinDia = 23) {
  const ocupacionPorDia = {};

  ocupacion.forEach(({ FECHA_HORA_INICIO, FECHA_HORA_FINAL }) => {
    const inicio = new Date(FECHA_HORA_INICIO);
    const final = new Date(FECHA_HORA_FINAL);
    const fecha = obtenerFechaISO(FECHA_HORA_INICIO);
    if (!ocupacionPorDia[fecha]) ocupacionPorDia[fecha] = [];
    ocupacionPorDia[fecha].push({ inicio, final });
  });

  const disponibilidad = {};
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  const unAnioDespues = new Date(hoy);
  unAnioDespues.setFullYear(hoy.getFullYear() + 1);
  unAnioDespues.setHours(0, 0, 0, 0);

  let fechaActualIteracion = new Date(hoy);

  while (fechaActualIteracion <= unAnioDespues) {
    const fechaISO = obtenerFechaISO(fechaActualIteracion);
    const bloquesHorariosCompletos = generarBloquesHorarios(horaInicioDia, horaFinDia);

    if (ocupacionPorDia[fechaISO]) {
      const ocupacionesDelDia = ocupacionPorDia[fechaISO];
      const horasOcupadas = new Set();

      ocupacionesDelDia.forEach(({ inicio, final }) => {
        // Ahora usamos getHours() (hora local) en vez de getUTCHours()
        const horaInicio = inicio.getHours();
        const horaFin = final.getHours();

        for (let h = horaInicio; h < horaFin; h++) {
          horasOcupadas.add(`${h.toString().padStart(2, '0')}:00`);
        }

        if (horaFin >= horaInicioDia && horaFin <= horaFinDia) {
          horasOcupadas.add(`${horaFin.toString().padStart(2, '0')}:00`);
        }
      });

      const horasDisponiblesDelDia = bloquesHorariosCompletos.filter(hora => !horasOcupadas.has(hora));
      disponibilidad[fechaISO] = horasDisponiblesDelDia;
    } else {
      disponibilidad[fechaISO] = bloquesHorariosCompletos;
    }

    fechaActualIteracion.setDate(fechaActualIteracion.getDate() + 1);
  }

  return disponibilidad;
}
