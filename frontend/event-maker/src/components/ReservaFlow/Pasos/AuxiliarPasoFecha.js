// Función auxiliar para obtener la fecha en formato YYYY-MM-DD
function obtenerFechaISO(dateString) {
  return new Date(dateString).toISOString().split('T')[0];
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
    // convertir fechas a formato ISO
    const fecha = obtenerFechaISO(reserva.FECHA_HORA_INICIO);
    const inicio = new Date(reserva.FECHA_HORA_INICIO);
    const final = new Date(reserva.FECHA_HORA_FINAL);
    // calculamos la cantidad de horas que hay entre el inicio y fin
    const horasOcupadas = calcularHoras(inicio, final);
    if (!acc[fecha]) acc[fecha] = 0;
    acc[fecha] += horasOcupadas;

    return acc;
  }, {});
}

// Función que calcula la cantidad de horas ocupadas y disponibles por día según la fecha
export function calcularDisponibilidadPorDia(ocupacion, horasPorDia = 16) {
  const agrupado = agruparHorasOcupadasPorFecha(ocupacion);
  return Object.entries(agrupado).map(([fecha, horasOcupadas]) => ({
    fecha,
    horas_ocupadas: horasOcupadas,
    horas_disponibles: Math.max(0, horasPorDia - horasOcupadas),
  }));
}

// Función que calcula las horas disponibles para una fecha y hasta un año en el futuro
export function obtenerHorasDisponiblesPorDia(ocupacion, horaInicioDia = 7, horaFinDia = 23) {
  const ocupacionPorDia = {};

  // Calculamos la ocupación por día
  ocupacion.forEach(({ FECHA_HORA_INICIO, FECHA_HORA_FINAL }) => {
    const inicio = new Date(FECHA_HORA_INICIO);
    const final = new Date(FECHA_HORA_FINAL);
    const fecha = obtenerFechaISO(FECHA_HORA_INICIO);
    if (!ocupacionPorDia[fecha]) ocupacionPorDia[fecha] = [];
    ocupacionPorDia[fecha].push({ inicio, final });
  });

  const disponibilidad = {};
  // Obtenemos la fecha actual y la normalizamos a inicio del día para la iteración
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  // Calculamos la fecha de un año en el futuro desde hoy
  const unAnioDespues = new Date(hoy);
  unAnioDespues.setFullYear(hoy.getFullYear() + 1);
  unAnioDespues.setHours(0, 0, 0, 0);

  let fechaActualIteracion = new Date(hoy); // Iniciamos la iteración desde hoy

  // Iteramos día por día desde hoy hasta un año en el futuro
  while (fechaActualIteracion <= unAnioDespues) {
    const fechaISO = obtenerFechaISO(fechaActualIteracion);
    // Generamos todos los bloques horarios posibles para un día completo
    const bloquesHorariosCompletos = generarBloquesHorarios(horaInicioDia, horaFinDia);

    if (ocupacionPorDia[fechaISO]) {
      // Si hay ocupaciones para este día, calculamos las horas ocupadas y filtramos
      const ocupacionesDelDia = ocupacionPorDia[fechaISO];
      const horasOcupadas = new Set();

      ocupacionesDelDia.forEach(({ inicio, final }) => {
        const horaInicio = inicio.getUTCHours();
        const horaFin = final.getUTCHours();

        // Marcamos cada hora dentro del rango de ocupación como ocupada
        for (let h = horaInicio; h < horaFin; h++) {
          horasOcupadas.add(`${h.toString().padStart(2, '0')}:00`);
        }

        // También marca la hora de finalización de la reserva como ocupada
        // Esto asegura que la hora inmediatamente posterior no sea un inicio válido, evita ciertos bug y es compatible con la lógica
        // de negocio definida al principio 
        if (horaFin >= horaInicioDia && horaFin <= horaFinDia) {
          horasOcupadas.add(`${horaFin.toString().padStart(2, '0')}:00`);
        }
      });

      // Las horas disponibles son los bloques completos menos las horas ocupadas
      const horasDisponiblesDelDia = bloquesHorariosCompletos.filter(hora => !horasOcupadas.has(hora));
      disponibilidad[fechaISO] = horasDisponiblesDelDia;
    } else {
      // Si un día no está en ocupación, se considera que está completamente disponible (desde la hora de inicio a fin)
      disponibilidad[fechaISO] = bloquesHorariosCompletos;
    }

    // Avanzamos al siguiente día para la próxima iteración
    fechaActualIteracion.setDate(fechaActualIteracion.getDate() + 1);
  }

  return disponibilidad;
}