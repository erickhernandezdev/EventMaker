import { useState } from 'react';
import { Button } from 'react-bootstrap';
import Modal from 'react-bootstrap/Modal';
import "../Modal.css"

export default function DeleteModal({entity, type}) {
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    return (
        <>
            <Button className="btn-view" onClick={handleShow}> Eliminar </Button>  
            <Modal show={show} dialogClassName="modal-60w" onHide={handleClose} backdrop="static" keyboard={false} centered>
                <Modal.Header closeButton> </Modal.Header>
                <Modal.Body>
                    {(type === "salas") && (
                        <h2> DELETE {entity.name} ? </h2>
                    )}
                </Modal.Body>
            </Modal>
        </>
    );
}