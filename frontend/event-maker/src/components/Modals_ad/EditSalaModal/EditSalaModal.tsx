import { useForm } from 'react-hook-form';
import Modal from 'react-bootstrap/Modal';
import { Button, Form } from 'react-bootstrap';
import "../../Modals_su/AddCentroModal/add_modal.css";

function Add_modal({ formData, onClose, onSave }) {
    const {
        // Registra cada campo del formulario
        register,
        // Maneja la validación del formulario
        handleSubmit,
        // Maneja el estado del formulario
        formState: { errors, isSubmitted }
    } = useForm();

    // REGEX PARA VALIDAR FIELDS
    const name_regex = /^[a-zA-Z0-9 ]{8,20}$/
    const desc_regex = /^[a-zA-Z0-9 ]{15,50}$/
    const capacity_regex = /^(1[0-2][0-9]|130|[1-9][0-9]|10)$/;
    const num_sala_regex = /^(100|[1-9]?[0-9])$/;
    const precio_base_regex = /^(10000|[1-2][0-9]{4}|3[0-4][0-9]{3}|35000)$/;

    const onSubmit = async (data) => {

    };

    return (
        <Modal show onHide={onClose} backdrop="static" keyboard={false} >
            <Modal.Header closeButton>
                <Modal.Title>Editar Sala</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <Form className='full-form' onSubmit={handleSubmit(onSave)} noValidate>

                    {/* NOMBRE */}
                    <Form.Group controlId="nombre">
                        <Form.Label>Nombre</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder={formData.NOMBRE}
                            {...register("nombre", {
                                required: "Se requiere un nombre.",
                                pattern: {
                                    value: name_regex,
                                    message: "Debe tener entre 8 y 20 caracteres alfanuméricos."
                                }
                            })}
                            isInvalid={isSubmitted && !!errors.nombre}
                        />
                        {isSubmitted && errors.nombre && (
                            <Form.Text className="text-danger"> {errors.nombre.message as String} </Form.Text>
                        )}
                    </Form.Group>

                    {/* DESCRIPCION */}
                    <Form.Group controlId="descripcion">
                        <Form.Label>Descripcion</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder={formData.DESCRIPCION}
                            {...register("descripcion", {
                                required: "Se requiere una descripcion.",
                                pattern: {
                                    value: desc_regex,
                                    message: "Debe tener entre 10 y 50 caracteres alfanuméricos."
                                }
                            })}
                            isInvalid={isSubmitted && !!errors.descripcion}
                        />
                        {isSubmitted && errors.descripcion && (
                            <Form.Text className="text-danger"> {errors.descripcion.message as String} </Form.Text>
                        )}
                    </Form.Group>

                    {/* CAPACIDAD */}
                    <Form.Group controlId="capacidad">
                        <Form.Label>Capacidad</Form.Label>
                        <Form.Control
                            type="number"
                            placeholder={formData.CAPACIDAD}
                            {...register("capacidad", {
                                required: "Se requiere una capacidad.",
                                pattern: {
                                    value: capacity_regex,
                                    message: "Debe estar en 10 y 130."
                                }
                            })}
                            isInvalid={isSubmitted && !!errors.capacidad}
                        />
                        {isSubmitted && errors.capacidad && (
                            <Form.Text className="text-danger"> {errors.capacidad.message as String} </Form.Text>
                        )}
                    </Form.Group>

                    {/* NUMERO SALA */}
                    <Form.Group controlId="num_sala">
                        <Form.Label>Numero Sala</Form.Label>
                        <Form.Control
                            type="number"
                            placeholder={formData.NUMERO_SALA}
                            {...register("num_sala", {
                                required: "Se requiere un numero de sala.",
                                pattern: {
                                    value: num_sala_regex,
                                    message: "Debe estar en 0 y 100."
                                }
                            })}
                            isInvalid={isSubmitted && !!errors.num_sala}
                        />
                        {isSubmitted && errors.num_sala && (
                            <Form.Text className="text-danger"> {errors.num_sala.message as String} </Form.Text>
                        )}
                    </Form.Group>

                    {/* DISPONIBLE */}
                    <Form.Group controlId="disponible">
                        <Form.Label>Disponibilidad</Form.Label>
                        <Form.Select {...register("num_sala")}>
                            <option value={0}>Disponible</option>
                            <option value={1}>Ocupada</option>
                        </Form.Select>
                    </Form.Group>

                    {/* PRECIO BASE HORA*/}
                    <Form.Group controlId="precio_base_hora">
                        <Form.Label>Precio Base Hora</Form.Label>
                        <Form.Control
                            type="number"
                            placeholder={formData.PRECIO_BASE_HORA}
                            {...register("precio_base_hora", {
                                required: "Se requiere un precio base.",
                                pattern: {
                                    value: precio_base_regex,
                                    message: "Debe estar en 10 000 y 35 000."
                                }
                            })}
                            isInvalid={isSubmitted && !!errors.precio_base_hora}
                        />
                        {isSubmitted && errors.precio_base_hora && (
                            <Form.Text className="text-danger"> {errors.precio_base_hora.message as String} </Form.Text>
                        )}
                    </Form.Group>
                </Form>
            </Modal.Body>

            <Modal.Footer className="modal-buttons">
                <Button variant="secondary" onClick={onClose}>
                    Cancelar
                </Button>

                <Button variant="primary" onClick={() => document.querySelector('form')?.requestSubmit()}>
                    Editar Sala
                </Button>
            </Modal.Footer>
        </Modal>
    );
}

export default Add_modal;