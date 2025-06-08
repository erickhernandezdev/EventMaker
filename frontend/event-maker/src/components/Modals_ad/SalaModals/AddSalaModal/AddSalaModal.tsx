import { useForm } from 'react-hook-form';
import Modal from 'react-bootstrap/Modal';
import { Button, Form } from 'react-bootstrap';
import "../../../Modals_su/AddCentroModal/add_modal.css";
import Loading from '../../../Loading/Loading';

function AddSalaModal({ onClose, onCreate, isLoading }) {
    const {
        // Registra cada campo del formulario
        register,
        // Maneja la validación del formulario
        handleSubmit,
        // Maneja el estado del formulario
        formState: { errors, isSubmitted }
    } = useForm();

    // REGEX PARA VALIDAR FIELDS
    const name_regex = /^[a-zA-Z0-9 ,._\/]{4,20}$/;
    const desc_regex = /^[a-zA-Z0-9 ,._\/]{15,50}$/;
    const capacity_regex = /^(1[0-2][0-9]|130|[1-9][0-9]|10)$/;
    const num_sala_regex = /^(100|[1-9]?[0-9])$/;
    const piso_regex = /^[1-5]$/;
    const precio_base_regex = /^(10000|[1-2][0-9]{4}|3[0-4][0-9]{3}|35000)$/;

    // Maneja el evento de envío del formulario
    const onSubmit = async (data) => {
        const nuevaSala = {
            NOMBRE: data.nombre,
            DESCRIPCION: data.descripcion,
            CAPACIDAD: data.capacidad,
            NUMERO_SALA: data.num_sala,
            PISO: data.piso,
            DISPONIBLE: data.disponible = '0',
            PRECIO_BASE_HORA: data.precio_base_hora,
            ID_CENTRO_EVENTOS: 88,
            ID_PERSONA: 16
        };

        await onCreate(nuevaSala);
        onClose();
    };

    return (
        <Modal show onHide={onClose} backdrop="static" keyboard={false} centered>
            {!isLoading && (
                <Modal.Header closeButton className="ag-ce-modal-header">
                    <Modal.Title>Añadir Sala</Modal.Title>
                </Modal.Header>
            )}

            <Modal.Body className="ag-ce-modal-body">
                {isLoading ? (
                    <div className="delete-loading-wrapper">
                        <p className="add-modal-message">
                            Agregando sala...
                        </p>
                        <Loading />
                    </div>
                ) : (
                    <Form className="ag-ce-full-form" onSubmit={handleSubmit(onSubmit)} noValidate>
                        {/* NOMBRE */}
                        <Form.Group controlId="nombre" className="ag-ce-form-group">
                            <Form.Label>Nombre</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Ingrese el nombre de la sala..."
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
                        <Form.Group controlId="descripcion" className="ag-ce-form-group">
                            <Form.Label>Descripcion</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Ingrese la descripcion de la sala..."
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
                        <Form.Group controlId="capacidad" className="ag-ce-form-group">
                            <Form.Label>Capacidad</Form.Label>
                            <Form.Control
                                type="number"
                                placeholder="Ingrese la capacidad de la sala..."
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
                        <Form.Group controlId="num_sala" className="ag-ce-form-group">
                            <Form.Label>Número Sala</Form.Label>
                            <Form.Control
                                type="number"
                                placeholder="Ingrese el numero de la sala..."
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

                        {/* PISO */}
                        <Form.Group controlId="piso" className="ag-ce-form-group">
                            <Form.Label>Piso</Form.Label>
                            <Form.Control
                                type="number"
                                placeholder="Ingrese el piso de la sala..."
                                {...register("piso", {
                                    required: "Se requiere un piso.",
                                    pattern: {
                                        value: piso_regex,
                                        message: "Debe estar entre 1 y 5."
                                    }
                                })}
                                isInvalid={isSubmitted && !!errors.piso}
                            />
                            {isSubmitted && errors.piso && (
                                <Form.Text className="text-danger"> {errors.piso.message as String} </Form.Text>
                            )}
                        </Form.Group>


                        {/* DISPONIBLE */}
                        <Form.Group controlId="disponible" className="ag-ce-form-group">
                            <Form.Label>Disponibilidad</Form.Label>
                            <Form.Select {...register("disponible")}>
                                <option value={0}>Disponible</option>
                                <option value={1}>Ocupada</option>
                            </Form.Select>
                        </Form.Group>

                        {/* PRECIO BASE HORA*/}
                        <Form.Group controlId="precio_base_hora" className="ag-ce-form-group">
                            <Form.Label>Precio Base Hora</Form.Label>
                            <Form.Control
                                type="number"
                                placeholder="Ingrese el precio base de la sala..."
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
                )}
            </Modal.Body>

            {!isLoading && (
                <Modal.Footer className="ag-ce-modal-buttons">
                    <Button variant="ag-ce-secondary" onClick={onClose}>
                        Cancelar
                    </Button>
                    <Button variant="ag-ce-primary" onClick={() => document.querySelector('form')?.requestSubmit()}>
                        Crear
                    </Button>
                </Modal.Footer>
            )}
        </Modal>
    );
}

export default AddSalaModal;