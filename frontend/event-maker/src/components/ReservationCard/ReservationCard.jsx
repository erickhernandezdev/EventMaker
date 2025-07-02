import "../ItemCard/EntityCard.css";

const ReservationCard = ({ entity, onView }) => {
    return (
        <div className="entity-item">
            <div className="entity-info">
                <h3 className="entity-id">Reservacion #{entity.id}</h3>
            </div>

            <div className="entity-actions">
                <button className="btn-view" onClick={onView}>Ver</button>
            </div>
        </div >
    );
};

export default ReservationCard;
