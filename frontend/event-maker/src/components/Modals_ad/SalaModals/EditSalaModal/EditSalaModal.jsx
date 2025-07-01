import Modal from 'react-bootstrap/Modal';
import { useForm } from "react-hook-form";
import { Form, FormGroup, Button } from "react-bootstrap";
import "../../../Modals_su/AddCentroModal/add_modal.css";
import Loading from "../../../Loading/Loading";

const EditSalaModal = ({ formData, onClose, onSave, isLoading }) => {
    // Initialize the form with react-hook-form
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitted },
    } = useForm({
        defaultValues: {
            NOMBRE: formData.NOMBRE,
            DESCRIPCION: formData.DESCRIPCION,
            CAPACIDAD: formData.CAPACIDAD,
            NUMERO_SALA: formData.NUMERO_SALA,
            PISO: formData.PISO,
            DISPONIBLE: formData.DISPONIBLE,
            PRECIO_BASE_HORA: formData.PRECIO_BASE_HORA,
            ID_PERSONA: formData.ID_PERSONA,
            ID_CENTRO_EVENTOS: formData.ID_CENTRO_EVENTOS
        },
    });

    // REGEX PARA VALIDAR FIELDS
    const name_regex = /^[a-zA-Z0-9 ,._\/]{5,20}$/;
    const desc_regex = /^[a-zA-Z0-9 ,._\/]{15,50}$/;
    const capacity_regex = /^(1[0-2][0-9]|130|[1-9][0-9]|10)$/;
    const num_sala_regex = /^(100|[1-9]?[0-9])$/;
    const piso_regex = /^[1-5]$/;
    const precio_base_regex = /^(10000|[1-2][0-9]{4}|3[0-4][0-9]{3}|35000)$/;

    return (
        <Modal show onHide={onClose} backdrop="static" keyboard={false} centered>
            {!isLoading && (
                <Modal.Header closeButton>
                    <Modal.Title>Editar Sala</Modal.Title>
                </Modal.Header>
            )}
            <Form
                onSubmit={handleSubmit((data) => onSave(data))}
                className="ed-ce-full-form"
                noValidate
            >
                {isLoading ? (
                    <Modal.Body className="ed-ce-modal-body">
                        <div className="delete-loading-wrapper">
                            <p className="add-modal-message">Editando sala...</p>
                            <Loading />
                        </div>
                    </Modal.Body>
                ) : (
                    <Modal.Body className="ed-ce-modal-body">

                        {/* NOMBRE */}
                        <FormGroup className="ed-ce-form-group">
                            <Form.Label>Nombre *</Form.Label>
                            <Form.Control
                                type="text"
                                id="nombre"
                                {...register("NOMBRE", {
                                    required: "El nombre es obligatorio",
                                    pattern: {
                                        value: name_regex,
                                        message: "Debe tener entre 5 y 20 caracteres alfanuméricos."
                                    },
                                })}
                            />
                            {isSubmitted && errors.NOMBRE && (
                                <Form.Text className="text-danger">
                                    {errors.NOMBRE.message}
                                </Form.Text>
                            )}
                        </FormGroup>


                        {/* DESCRIPCION */}
                        <FormGroup>
                            <Form.Label>Descripcion *</Form.Label>
                            <Form.Control
                                type="text"
                                id="descripcion"
                                {...register("DESCRIPCION", {
                                    required: "La descripcion es obligatoria",
                                    pattern: {
                                        value: desc_regex,
                                        message: "Debe tener entre 10 y 50 caracteres alfanuméricos."
                                    },
                                })}
                            />
                            {isSubmitted && errors.DESCRIPCION && (
                                <Form.Text className="text-danger">
                                    {errors.DESCRIPCION.message}
                                </Form.Text>
                            )}
                        </FormGroup>

                        {/* CAPACIDAD */}
                        <FormGroup>
                            <Form.Label>Capacidad *</Form.Label>
                            <Form.Control
                                type="number"
                                id="capacidad"
                                {...register("CAPACIDAD", {
                                    required: "La capacidad es obligatoria",
                                    pattern: {
                                        value: capacity_regex,
                                        message: "Debe estar en 10 y 130."
                                    },
                                })}
                            />
                            {isSubmitted && errors.CAPACIDAD && (
                                <Form.Text className="text-danger">
                                    {errors.CAPACIDAD.message}
                                </Form.Text>
                            )}
                        </FormGroup>

                        {/* NUMERO SALA */}
                        <FormGroup>
                            <Form.Label>Número Sala *</Form.Label>
                            <Form.Control
                                type="number"
                                id="num_sala"
                                {...register("NUMERO_SALA", {
                                    required: "El numero de sala es obligatorio",
                                    pattern: {
                                        value: num_sala_regex,
                                        message: "Debe estar en 0 y 100."
                                    },
                                })}
                            />
                            {isSubmitted && errors.NUMERO_SALA && (
                                <Form.Text className="text-danger">
                                    {errors.NUMERO_SALA.message}
                                </Form.Text>
                            )}
                        </FormGroup>

                        {/* PISO */}
                        <FormGroup>
                            <Form.Label>Piso *</Form.Label>
                            <Form.Control
                                type="number"
                                id="piso"
                                {...register("PISO", {
                                    required: "El numero de piso es obligatorio",
                                    pattern: {
                                        value: piso_regex,
                                        message: "Debe estar en 1 y 5."
                                    },
                                })}
                            />
                            {isSubmitted && errors.PISO && (
                                <Form.Text className="text-danger">
                                    {errors.PISO.message}
                                </Form.Text>
                            )}
                        </FormGroup>

                        {/* DISPONIBLE */}
                        <Form.Group controlId="disponible">
                            <Form.Label>Disponibilidad</Form.Label>
                            <Form.Select {...register("DISPONIBLE")}>
                                <option value={0}>Disponible</option>
                                <option value={1}>Ocupada</option>
                            </Form.Select>
                        </Form.Group>


                        {/* PRECIO BASE HORA */}
                        <FormGroup>
                            <Form.Label>Precio Base Hora *</Form.Label>
                            <Form.Control
                                type="number"
                                id="precio_base_hora"
                                {...register("PRECIO_BASE_HORA", {
                                    required: "El precio base es obligatorio",
                                    pattern: {
                                        value: precio_base_regex,
                                        message: "Debe estar en 10 000 y 35 000."
                                    },
                                })}
                            />
                            {isSubmitted && errors.PRECIO_BASE_HORA && (
                                <Form.Text className="text-danger">
                                    {errors.PRECIO_BASE_HORA.message}
                                </Form.Text>
                            )}
                        </FormGroup>

                        {!isLoading && (
                            <Modal.Footer className="ed-ce-modal-buttons">
                                <Button variant="ed-ce-secondary" onClick={onClose}>
                                    Cancelar
                                </Button>
                                <Button
                                    variant="ed-ce-primary"
                                    onClick={() => document.querySelector("form")?.requestSubmit()}
                                >
                                    Editar
                                </Button>
                            </Modal.Footer>
                        )}
                    </Modal.Body>
                )}
            </Form>
        </Modal >
    );
};

export default EditSalaModal;