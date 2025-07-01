import React from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
import "../../ServiciosModals/EditServicioModal/EditServicioModal.css";
import Loading from "../../../Loading/Loading";

const EditTipoServicioModal = ({ formData, onClose, onSave, isLoading }) => {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitted },
    } = useForm({
        defaultValues: {
            NOMBRE: formData.NOMBRE,
            DESCRIPCION: formData.DESCRIPCION,
            ID_PERSONA: formData.ID_PERSONA,
        },
    });

    // REGEX PARA VALIDAR FIELDS
    const name_regex = /^[a-zA-Z0-9 ,._\/]{5,20}$/;
    const desc_regex = /^[a-zA-Z0-9 ,._\/]{15,50}$/;

    return (
        <Modal show onHide={onClose} backdrop="static" keyboard={false} centered>
            {!isLoading && (
                <Modal.Header closeButton className="ed-ce-modal-header">
                    <Modal.Title>Editar Tipo Servicio</Modal.Title>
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
                            <p className="add-modal-message">Editando tipo servicio...</p>
                            <Loading />
                        </div>
                    </Modal.Body>
                ) : (
                    <Modal.Body className="ed-ce-modal-body">
                        <Form.Group controlId="nombre" className="ed-ce-form-group">
                            <Form.Label className="fs-6">Nombre *</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Ingrese el nombre del tipo de servicio"
                                {...register("NOMBRE", {
                                    required: "Se requiere un nombre.",
                                    pattern: {
                                        value: name_regex,
                                        message:
                                            "Debe tener entre 5 y 20 caracteres alfanuméricos.",
                                    },
                                })}
                                isInvalid={isSubmitted && !!errors.NOMBRE}
                            />
                            {isSubmitted && errors.NOMBRE && (
                                <Form.Text className="text-danger">
                                    {errors.NOMBRE.message}
                                </Form.Text>
                            )}
                        </Form.Group>

                        <Form.Group controlId="descripcion" className="ed-ce-form-group">
                            <Form.Label className="fs-6">Descripción *</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                placeholder="Ingrese la descripcion del tipo de servicio"
                                {...register("DESCRIPCION", {
                                    required: "Se requiere una descripcion.",
                                    pattern: {
                                        value: desc_regex,
                                        message: "Debe tener al menos 10 caracteres alfanuméricos.",
                                    },
                                })}
                                isInvalid={isSubmitted && !!errors.DESCRIPCION}
                            />
                            {isSubmitted && errors.DESCRIPCION && (
                                <Form.Text className="text-danger">
                                    {errors.DESCRIPCION.message}
                                </Form.Text>
                            )}
                        </Form.Group>

                    </Modal.Body>
                )}

                {!isLoading && (
                    <Modal.Footer className="ed-ce-modal-buttons">
                        <Button variant="ed-ce-secondary" onClick={onClose}>
                            Cancelar
                        </Button>
                        <Button
                            variant="ed-ce-primary"
                            onClick={() => document.querySelector("form").requestSubmit()}
                        >
                            Editar
                        </Button>
                    </Modal.Footer>
                )}
            </Form>
        </Modal>
    );
};

export default EditTipoServicioModal;
