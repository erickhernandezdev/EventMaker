import React, { useState } from 'react';

function CalendarioInteractivo({ fechaSeleccionada, onFechaChange, diasNoDisponibles = [] }) {
  const [fechaActual, setFechaActual] = useState(new Date());

  const hoy = new Date();
  const manana = new Date(hoy);
  manana.setDate(hoy.getDate() + 1);

  const limiteSuperior = new Date(hoy);
  limiteSuperior.setFullYear(hoy.getFullYear() + 1);

  const cambiarMes = (mes) => {
    setFechaActual(new Date(fechaActual.getFullYear(), fechaActual.getMonth() + mes, 1));
  };

  const renderizarDias = () => {
    const mes = fechaActual.getMonth();
    const ano = fechaActual.getFullYear();
    const primerDiaDelMes = new Date(ano, mes, 1).getDay();
    const diasEnMes = new Date(ano, mes + 1, 0).getDate();
    const celdas = [];

    // Celdas vacías para los días antes del inicio del mes
    for (let i = 0; i < primerDiaDelMes; i++) {
      celdas.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }

    // Celdas para cada día del mes
    for (let dia = 1; dia <= diasEnMes; dia++) {
      const fechaDelDia = new Date(ano, mes, dia);
      const fechaISO = fechaDelDia.toISOString().split('T')[0];

      const estaNoDisponible = diasNoDisponibles.includes(fechaISO);
      const estaSeleccionado = fechaSeleccionada === fechaISO;
      const estaFueraDeRango = fechaDelDia < manana || fechaDelDia > limiteSuperior;

      const isDisabled = estaNoDisponible || estaFueraDeRango;

      celdas.push(
        <button
          key={dia}
          disabled={isDisabled}
          className={`calendar-day 
            ${estaSeleccionado ? 'selected' : ''}
            ${estaNoDisponible ? 'unavailable' : ''}
            ${estaFueraDeRango ? 'out-of-range' : ''}`}
          onClick={() => onFechaChange(fechaISO)}
        >
          {dia}
        </button>
      );
    }
    return celdas;
  };

  const puedeIrAtras = fechaActual.getMonth() > hoy.getMonth() || fechaActual.getFullYear() > hoy.getFullYear();
  const puedeIrAdelante = fechaActual.getMonth() < limiteSuperior.getMonth() || fechaActual.getFullYear() < limiteSuperior.getFullYear();

  return (
    <div className="calendar-interactive">
      <div className="calendar-header">
        <button onClick={() => cambiarMes(-1)} disabled={!puedeIrAtras}>‹</button>
        <span>{fechaActual.toLocaleString('es-ES', { month: 'long', year: 'numeric' })}</span>
        <button onClick={() => cambiarMes(1)} disabled={!puedeIrAdelante}>›</button>
      </div>
      <div className="calendar-grid-header">
        {['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá'].map(d => <div key={d}>{d}</div>)}
      </div>
      <div className="calendar-grid">
        {renderizarDias()}
      </div>
    </div>
  );
}

export default CalendarioInteractivo;