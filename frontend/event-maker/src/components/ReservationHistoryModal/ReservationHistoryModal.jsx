import Modal from 'react-bootstrap/Modal';
import { Button } from 'react-bootstrap';
import "../Modals_su/view_modal/view_modal.css";

function ReservationHistoryModal({ entity, onClose, rooms, services }) {
    const nombresSalas = rooms.map(r => r.NOMBRE).join(', ');
    const nombresServicios = services.map(s => s.NOMBRE).join(', ');

    console.log("ROOMS:", rooms);
    console.log("SERVICES:", services);
    return (
        <Modal show onHide={onClose} backdrop="static" keyboard={false} centered>
            <Modal.Header closeButton>
                <Modal.Title>Detalles de la Reservación</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <p><strong>ID:</strong> {entity.id}</p>
                <p><strong>Hora de inicio:</strong> {entity.fecha_inicio}</p>
                <p><strong>Hora de finalización:</strong> {entity.fecha_fin}</p>
                <p><strong>Salas reservadas:</strong> {nombresSalas || "Ninguna"}</p>
                <p><strong>Servicios adicionales reservados:</strong> {nombresServicios || "Ninguno"}</p>
            </Modal.Body>
        </Modal>
    );
}

export default ReservationHistoryModal;


// import Modal from 'react-bootstrap/Modal';
// import { Button } from 'react-bootstrap';
// //import "./ViewTipoModal.css"

// function ViewHistoriaReservaModal({ entity, onClose, rooms, services }) {
//     //console.log(entity.id)
//     console.log(rooms)
//     console.log(services)
//     // Formateamos los nombres de las salas y servicios 
//     const nombresSalas = rooms.map(r => r.NOMBRE).join(', ');
//     const nombresServicios = services.map(s => s.NOMBRE).join(', ');
//     return (
//         <Modal show onHide={onClose} backdrop="static" keyboard={false} centered>
//             <Modal.Header closeButton>
//                 <Modal.Title>Detalles de la reservación</Modal.Title>
//             </Modal.Header>
//             <Modal.Body>
//                 <p><strong>Cliente:</strong> {entity.PRIMER_NOMBRE + " " + entity.PRIMER_APELLIDO}</p>
//                 <p><strong>Correo electrónico:</strong> {entity.email}</p>
//                 <p><strong>Teléfono de contacto:</strong> {entity.TELEFONO_CONTACTO}</p>
//                 <p><strong>Tipo de evento:</strong> {entity.TIPO_EVENTO}</p>
//                 <p><strong>Fecha:</strong> {entity.date}</p>
//                 <p><strong>Hora de inicio:</strong> {entity.startTime}</p>
//                 <p><strong>Hora de finalización:</strong> {entity.endTime}</p>
//                 <p><strong>Salas reservadas:</strong> {nombresSalas}</p>
//                 <p><strong>Servicios adicionales reservadas:</strong> {nombresServicios}</p>

//             </Modal.Body>
//         </Modal>
//     );
// }
