import "../ItemCard/EntityCard.css";

const ReservationCard = ({ entity }) => {
    return (
        <div className="entity-item">

            <div className="entity-info">
                <h3 className="entity-id">Reservacion {entity.id}</h3>
                <p className="entity-date-start">{entity.fecha_inicio}</p>
                <p className="entity-date-end">{entity.fecha_fin}</p>
            </div>
        </div >
    );
};

export default ReservationCard;
