import { Modal } from "react-bootstrap";
import ImageSlider from "../../../ImageSlider/ImageSlider";
import "../../Modal.css"

function MBSalas({entity}) {
    return (
        <div className="container">
            <Modal.Title style={ {fontWeight: "bolder", paddingBottom: 8}}> {entity.name} </Modal.Title>
            <div className="title"> Nombre Sala </div>
            <div className="text"> {entity.name} </div>

            <div className="title"> Descripcion </div>
            <div className="text"> {entity.description} </div>

            <div className="title"> Capacidad </div>
            <div className="text"> {entity.capacity} personas. </div>

            <div className="title"> Imagenes </div>

            <ImageSlider images={entity.images}/>
        </div>
    );
}

export default MBSalas;