
import Modal from 'react-bootstrap/Modal';
import MBSalas from '../ModalBodies/ASalasBody/MBASalas';
import { useState } from 'react';
import { Button } from 'react-bootstrap';
import "../Modal.css"

function ViewModal({entity, type}) {
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    return (
        <>
            <Button className="btn-view" onClick={handleShow}> Ver </Button>  
            <Modal show={show} dialogClassName="modal-90w" onHide={handleClose} backdrop="static" keyboard={false}>
                <Modal.Header closeButton> </Modal.Header>
                <Modal.Body>
                    {(type === "salas") && (
                        <MBSalas entity={entity} type={type}/>
                    )}
                </Modal.Body>
            </Modal>
        </>
    );
}

export default ViewModal