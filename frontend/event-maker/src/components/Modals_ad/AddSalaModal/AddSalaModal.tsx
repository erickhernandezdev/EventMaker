import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { Button, Form } from 'react-bootstrap';
import "./AddSalaModal.css";

function Add_modal({ onClose, onCreate }) {
    // Estados para cada campo
    const [nombre, setNombre] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [capacidad, setCapacidad] = useState('');
    const [num_sala, setNumSala] = useState('');
    var [disponible, setDisponible] = useState('');
    const [precio_base_hora, setPrecioBaseHora] = useState('');
    const [id_centro_eventos, setIdCentroEventos] = useState('');
    const [id_persona, setIdPersona] = useState('');

    const handleSubmit = async () => {
        const nuevaSala = {
            NOMBRE: nombre,
            DESCRIPCION: descripcion,
            CAPACIDAD: capacidad,
            NUMERO_SALA: num_sala,
            DISPONIBLE: disponible = '0',
            PRECIO_BASE_HORA: precio_base_hora,
            ID_CENTRO_EVENTOS: id_centro_eventos,
            ID_PERSONA: id_persona
        };

        await onCreate(nuevaSala);
        onClose();
    };

    return (

        <Modal show onHide={onClose} backdrop="static" keyboard={false}>
            <Modal.Header closeButton>
                <Modal.Title>Añadir Sala</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <Form className='full-form'>

                    {/* Sección de nombres */}
                    <div className="row mt-3">
                        <Form.Group controlId="nombre" className="col-md-6">
                            <Form.Label>Nombre</Form.Label>
                            <Form.Control
                                type="text"
                                value={nombre}
                                onChange={(e) => setNombre(e.target.value)}
                            />
                        </Form.Group>

                        <Form.Group controlId="descripcion" className="col-md-6">
                            <Form.Label>Descripcion</Form.Label>
                            <Form.Control
                                type="text"
                                value={descripcion}
                                onChange={(e) => setDescripcion(e.target.value)}
                            />
                        </Form.Group>
                    </div>


                    {/* Sección de apellidos */}
                    <div className="row mt-3">
                        <Form.Group controlId="capacidad" className="col-md-6">
                            <Form.Label>Capacidad</Form.Label>
                            <Form.Control
                                type="number"
                                value={capacidad}
                                onChange={(e) => setCapacidad(e.target.value)}
                            />
                        </Form.Group>

                        <Form.Group controlId="num_sala" className="col-md-6">
                            <Form.Label>Numero Sala</Form.Label>
                            <Form.Control
                                type="number"
                                value={num_sala}
                                onChange={(e) => setNumSala(e.target.value)}
                            />
                        </Form.Group>


                        <Form.Group controlId="disponible" className="col-md-6">
                            <Form.Label>Estado</Form.Label>
                            <Form.Select
                                value={disponible}
                                onChange={(e) => setDisponible(e.target.value)}
                            >
                                <option value={0}>Disponible</option>
                                <option value={1}>Ocupada</option>
                            </Form.Select>
                        </Form.Group>

                        <Form.Group controlId="precio_base_hora" className="col-md-6">
                            <Form.Label>Precio Base Hora</Form.Label>
                            <Form.Control
                                type="text"
                                value={precio_base_hora}
                                onChange={(e) => setPrecioBaseHora(e.target.value)}
                            />
                        </Form.Group>

                        <Form.Group controlId="id_centro_eventos" className="col-md-6">
                            <Form.Label>ID Centro Eventos</Form.Label>
                            <Form.Control
                                type="number"
                                value={id_centro_eventos}
                                onChange={(e) => setIdCentroEventos(e.target.value)}
                            />
                        </Form.Group>

                        <Form.Group controlId="id_persona" className="col-md-6">
                            <Form.Label>ID Persona</Form.Label>
                            <Form.Control
                                type="number"
                                value={id_persona}
                                onChange={(e) => setIdPersona(e.target.value)}
                            />
                        </Form.Group>
                    </div>

                </Form>
            </Modal.Body>

            <Modal.Footer className="modal-buttons">
                <Button variant="secondary" onClick={onClose}>
                    Cancelar
                </Button>
                <Button variant="primary" onClick={handleSubmit}>
                    Crear Sala
                </Button>
            </Modal.Footer>
        </Modal>
    );
}

export default Add_modal;
