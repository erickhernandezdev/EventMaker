import { useForm } from 'react-hook-form';
import Modal from 'react-bootstrap/Modal';
import { Button, Form } from 'react-bootstrap';
import "../../../Modals_su/AddCentroModal/add_modal.css";
import Loading from '../../../Loading/Loading';

function Add_modal({ onClose, onCreate, isLoading }) {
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
    const path_regex = /^[a-zA-Z0-9 ,._\/]{4,25}$/;

    const onSubmit = async (data) => {
        const nuevoTipoServicio = {
            NOMBRE: data.nombre,
            DESCRIPCION: data.descripcion,
            ID_PERSONA: 16,
            IMAGEN_CARTA: data.imagen_carta,
        };
        await onCreate(nuevoTipoServicio);
        onClose();
    };

    return (
        <Modal show onHide={onClose} backdrop="static" keyboard={false} centered>
            {!isLoading && (
                <Modal.Header closeButton>
                    <Modal.Title>Añadir Tipo de Servicio</Modal.Title>
                </Modal.Header>
            )}

            <Modal.Body className="ag-ce-modal-body">
                {isLoading ? (
                    <div className="delete-loading-wrapper">
                        <p className="add-modal-message">
                            Agregando tipo de servicio...
                        </p>
                        <Loading />
                    </div>
                ) : (
                    <Form className='ag-ce-full-form' onSubmit={handleSubmit(onSubmit)} noValidate>

                        {/* NOMBRE */}
                        <Form.Group controlId="nombre">
                            <Form.Label>Nombre</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Ingrese el nombre del tipo de servicio..."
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
                                <Form.Text className="text-danger"> {errors.nombre.message} </Form.Text>
                            )}
                        </Form.Group>

                        {/* DESCRIPCION */}
                        <Form.Group controlId="descripcion">
                            <Form.Label>Descripcion</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Ingrese la descripcion del tipo de servicio..."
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
                                <Form.Text className="text-danger"> {errors.descripcion.message} </Form.Text>
                            )}
                        </Form.Group>

                        {/* IMAGEN CARTA */}
                        <Form.Group controlId="imagen_carta">
                            <Form.Label>Imagen Carta</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Ingrese el nombre de la imagen (se asume que es 'jpeg')."
                                {...register("imagen_carta", {
                                    required: "Se requiere un nombre de imagen.",
                                    pattern: {
                                        value: path_regex,
                                        message: "Debe tener entre 4 y 25 caracteres alfanuméricos."
                                    }
                                })}
                                isInvalid={isSubmitted && !!errors.nombre}
                            />
                            {isSubmitted && errors.imagen_carta && (
                                <Form.Text className="text-danger"> {errors.imagen_carta.message} </Form.Text>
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

export default Add_modal;
