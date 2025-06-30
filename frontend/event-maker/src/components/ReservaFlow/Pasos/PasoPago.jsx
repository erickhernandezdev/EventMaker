import React from 'react';

function PasoPago({ retroceder, datos }) {
  const handlePago = () => {
    alert("¡Pago simulado con éxito!");
    console.log("Datos finales de la reserva:", datos);
  };

  return (
    <>
      <h4>Paso final: Pago</h4>
      <p>Aquí se integraría la plataforma de pago de tu elección.</p>
      <div className="nav-buttons">
        <button onClick={retroceder}>Anterior</button>
        <button onClick={handlePago}>Pagar ahora</button>
      </div>
    </>
  );
}

export default PasoPago;