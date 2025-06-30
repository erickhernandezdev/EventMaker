import React from 'react';

function PasoResumen({ avanzar, retroceder, datos, actualizar }) {
    // This function is now only for deleting services
    const handleEliminarServicio = (id) => {
        actualizar({ serviciosSeleccionados: datos.serviciosSeleccionados.filter(s => s.id !== id) });
    };

    return (
        <>
            <h4>Resumen de tu reserva</h4>
            <div className="summary-details">
                <p><strong>Fecha:</strong> {new Date(datos.fecha + 'T00:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                <p><strong>Hora inicial:</strong> {datos.horaInicio} a.m</p>
                <p><strong>Hora final:</strong> {datos.horaFin} p.m</p>
            </div>

            <h4 style={{marginTop: '2rem'}}>Sala seleccionada:</h4>
            <div className="item-list">
                {datos.salasSeleccionadas.map(s => (
                    // The "Eliminar" button has been removed from here
                    <div key={s.id} className="item-card">
                        <img src={s.imagen} alt={s.nombre} />
                        <p className="item-name">{s.nombre}</p>
                    </div>
                ))}
            </div>

            <h4 style={{marginTop: '2rem'}}>Servicios seleccionados:</h4>
            <div className="item-list">
                 {datos.serviciosSeleccionados.map(s => (
                    <div key={s.id} className="item-card">
                        <img src={s.imagen} alt={s.nombre} />
                        <p className="item-name">{s.nombre}</p>
                        <button onClick={() => handleEliminarServicio(s.id)} className="btn-eliminar">Eliminar</button>
                    </div>
                ))}
            </div>

            <div className="nav-buttons">
                <button onClick={retroceder}>Anterior</button>
                <button onClick={avanzar}>Proceder con la compra</button>
            </div>
        </>
    );
}

export default PasoResumen;