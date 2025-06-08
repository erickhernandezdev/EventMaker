import Modal from 'react-bootstrap/Modal';
import { useForm } from "react-hook-form";
import { Form, FormGroup, Button } from "react-bootstrap";
import "../../../Modals_su/AddCentroModal/add_modal.css";
import Loading from '../../../Loading/Loading';

const EditTipoServicioModal = ({ formData, onChange, onClose, onSave, isLoading }) => {
    // Initialize the form with react-hook-form
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: {
            NOMBRE: formData.NOMBRE,
            DESCRIPCION: formData.DESCRIPCION,
            IMAGEN_CARTA: formData.IMAGEN_CARTA,
        },
    });

    // Handle form submission
    const onSubmit = (data) => {
        onSave(data);
    };

    // REGEX PARA VALIDAR FIELDS
    const name_regex = /^[a-zA-Z0-9 ,._\/]{4,20}$/;
    const desc_regex = /^[a-zA-Z0-9 ,._\/]{15,50}$/;
    const path_regex = /^[a-zA-Z0-9 ,._\/]{4,25}$/;

    return (
        <Modal show onHide={onClose} backdrop="static" keyboard={false} centered>
            {!isLoading && (
                <Modal.Header closeButton>
                    <Modal.Title>Editar Tipo Servicio</Modal.Title>
                </Modal.Header>
            )}
            < Modal.Body >
                {isLoading ? (
                    <div className="delete-loading-wrapper">
                        <p className="add-modal-message">
                            Editando tipo servicio...
                        </p>
                        <Loading />
                    </div>
                ) : (
                    <Form className="full-form" onSubmit={handleSubmit(onSubmit)} noValidate>

                        {/* NOMBRE */}
                        <FormGroup>
                            <Form.Label>Nombre</Form.Label>
                            <Form.Control
                                type="text"
                                id="nombre"
                                {...register("NOMBRE", {
                                    required: "El nombre es obligatorio",
                                    pattern: {
                                        value: name_regex,
                                        message: "Debe tener entre 8 y 20 caracteres alfanuméricos."
                                    },
                                })}
                                onChange={onChange}
                            />
                            {errors.NOMBRE && (
                                <Form.Text className="text-danger">{errors.NOMBRE.message as String}</Form.Text>
                            )}
                        </FormGroup>


                        {/* DESCRIPCION */}
                        <FormGroup>
                            <Form.Label>Descripcion</Form.Label>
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
                                onChange={onChange}
                            />
                            {errors.DESCRIPCION && (
                                <Form.Text className="text-danger">{errors.DESCRIPCION.message as String}</Form.Text>
                            )}
                        </FormGroup>

                        {/* IMAGEN CARTA */}
                        <FormGroup>
                            <Form.Label>Imagen Carta</Form.Label>
                            <Form.Control
                                type="text"
                                id="imagen_carta"
                                {...register("IMAGEN_CARTA", {
                                    required: "La imagen de carta es obligatoria.",
                                    pattern: {
                                        value: path_regex,
                                        message: "Debe tener entre 4 y 25 caracteres alfanuméricos."
                                    },
                                })}
                                onChange={onChange}
                            />
                            {errors.IMAGEN_CARTA && (
                                <Form.Text className="text-danger">{errors.IMAGEN_CARTA.message as String}</Form.Text>
                            )}
                        </FormGroup>
                    </Form>
                )}
                {!isLoading && (
                    <Modal.Footer className="ag-ce-modal-buttons">
                        <Button variant="ag-ce-secondary" onClick={onClose}>
                            Cancelar
                        </Button>
                        <Button variant="ag-ce-primary" onClick={() => document.querySelector('form')?.requestSubmit()}>
                            Editar
                        </Button>
                    </Modal.Footer>
                )}
            </Modal.Body>
        </Modal >
    );
};

export default EditTipoServicioModal;