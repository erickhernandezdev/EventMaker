import React from 'react';

function PasoPago({ retroceder, datos }) {
  const handlePago = () => {
    alert("¡Pago simulado!");
    console.log("Datos de la reserva:", datos);
  };

  return (
    <div>
      <h4>Paso final: Pago</h4>
      <p>Simular integración con plataforma de pago...</p>
      <button onClick={retroceder}>Anterior</button>
      <button onClick={handlePago}>Pagar</button>
    </div>
  );
}

export default PasoPago;
