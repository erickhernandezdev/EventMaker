import React, { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import "../Modal.css"

function EditModal({entity}) {
    const [show, setShow] = useState(false);
    const handleShow = () => setShow(true);
    const handleClose = () => setShow(false);

    const [amount, setAmount] = useState(entity.capacity);

    const handleAmount=(value)=> {
        // Minimum value
        if (value < 8) {
            setAmount(8);
        } else if (value > 125) { // Maximum value
            setAmount(125);
        } else {
           setAmount(value); 
        }
    }

    function saveChanges() {
        alert("Los cambios fueron guardados.");
        setShow(false)
    }

    const [inputFields, setInputFields]= useState([{ value: ""}]);
    const [inputField, setInputField]= useState([{value: ""}]);

    // Funcion para actualizar el valor de un Input Field
    const handleValueChange = (index, event) => {
        const values = [...inputFields];
        values[index].value = event.target.value;
        setInputFields(values);
    };

    const changeValue = (event) => {
        const value = [...inputField];
        value[0].value = event.target.value;
        setInputField(value);
    };

    // Funcion para agregar un campo de Input Field
    const handleAddFields = () => {
        setInputFields([...inputFields, {value: ""}]);
    };

    // Funcion para eliminar un campo de Input Field
    const handleDeleteFields = (index) => {
        const newInputFields = [...inputFields];
        newInputFields.splice(index, 1);
        setInputFields(newInputFields);
    };

    return (
        <>
            <Button className="btn-view" onClick={handleShow}>Editar</Button>
            <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false} dialogClassName="modal-90w">
                <Modal.Header closeButton/>
                <Modal.Body>
                    <div className="container">
                        <Modal.Title style={ {fontWeight: "bolder", paddingBottom: 8}}> {entity.name} </Modal.Title>
                    </div>
                    <div style={{width: "75%", justifyContent: "center", alignItems: "center", justifySelf: "center"}}>
                        <div className="container" style={{paddingBottom: 30}}>
                            <div className="title" style={{padding: 5}}>Nombre</div>
                            <input type="text"  placeholder={entity.name} value={inputField.value} onChange={(e) => changeValue(e)}/>
                        </div>

                        <div className="container" style={{paddingBottom: 30}}>
                            <div className="title" style={{padding: 5}}>Descripción</div>
                            <input type="text"  placeholder={entity.description} value={inputField.value} onChange={(e) => changeValue(e)}/>
                        </div>

                        <div className="container" style={{paddingBottom: 30}}>
                            <div className="title" style={{padding: 5}}>Capacidad</div>
                            <input type="number" value={amount} onChange={(e)=>handleAmount(Number(e.target.value))}/>
                        </div>

                        <div className="container" style={{paddingBottom: 15}}>
                            <div className="title" style={{padding: 5}}>Imágenes</div>

                            {entity.images.map((inputField, index) => (
                                <div className="inputlist-container" key={index}>
                                    <input type="text"
                                        placeholder={entity.images[index].img}
                                        value={inputField.value}
                                        onChange={(e) => handleValueChange(index, e)}
                                    />

                                    <button className="delete-btn" onClick={() => handleDeleteFields(index)}> 🗑︎ </button>
                                </div>
                            ))}
                            
                            <div className="container" style={{paddingLeft: "1rem"}}>
                                <button className="btn-view" onClick={handleAddFields}> Agregar Imagen </button>
                            </div>
                            
                        </div>
                    </div>

                    <div className="container" style={{justifyContent: "center", alignContent: "center", display: "flex", paddingBottom: "2rem"}}>
                        <Button className="btn-view" style={{justifySelf: "center", width: "12rem"}} onClick={saveChanges}> Guardar </Button>
                    </div>
                </Modal.Body>
                
            </Modal>
        </>
    );
}

export default EditModal;