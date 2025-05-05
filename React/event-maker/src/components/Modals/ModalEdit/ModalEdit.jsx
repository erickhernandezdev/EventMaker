import React, { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import "../Modal.css"

function EditModal({ entity, updateEntity }) {
    const [show, setShow] = useState(false);
    const [newName, setNewName] = useState(entity.name); // Initialize the name to the current entity's name

    const handleShow = () => setShow(true);
    const handleClose = () => setShow(false);

    // Update the name in the local state (for the input field)
    const handleNameChange = (event) => {
        setNewName(event.target.value);
    };

    // When the user clicks save, update the entity name in the parent component
    const handleSave = () => {
        updateEntity({ ...entity, name: newName }); // Pass the updated entity back to the parent
        handleClose();
    };

    return (
        <>
            <Button className="btn-view" onClick={handleShow}>Edit</Button>
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Edit Modal</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className="title" style={{padding: 0}}>Name</div>
                    <input type="text" value={newName} onChange={handleNameChange}/>

                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>Close</Button>
                    <Button variant="primary" onClick={handleSave}>Save</Button>
                </Modal.Footer>
            </Modal>
        </>
    );
}

export default EditModal;