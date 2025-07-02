import React, { useEffect, useState } from 'react';
import ReservationCard from '../ReservationCard/ReservationCard';
import { getReservations } from '../../api/profile';
import ReservationHistoryModal from '../ReservationHistoryModal/ReservationHistoryModal.jsx';
import "../../pages/EntitiesList/EntitiesList.css";
import Loading from "../Loading/Loading.jsx";

const ReservationHistory = () => {
    const [entities, setEntities] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [ViewModalOpen, setViewModalOpen] = useState(false);
    const [SelectedEntity, setSelectedEntity] = useState(null);
    const itemsPerPage = 5;

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getReservations();
                if (data.length === 0) {
                    console.log("Esta vacio");
                    setEntities([]);
                } else {
                    const mapped = data
                        .map((t) => ({
                            ...t,
                            id: t.ID_RESERVACION,
                            fecha_inicio: t.FECHA_INICIO,
                            fecha_fin: t.FECHA_FINAL,
                        }))
                    setEntities(mapped);

                }
            } catch (error) {
                console.error("Error fetching reservations:", error);
                setEntities([]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
        setCurrentPage(1);
    }, []);

    const indexOfLast = currentPage * itemsPerPage;
    const indexOfFirst = indexOfLast - itemsPerPage;
    const currentItems = entities.slice(indexOfFirst, indexOfLast);
    const totalPages = Math.ceil(entities.length / itemsPerPage);

    if (loading) return <Loading />;

    if (entities.length === 0) {
        return (
            <div className="description-message">
                Usted no ha hecho reservaciones.
            </div>
        );
    }
    const openViewModal = (entity) => {
        setSelectedEntity(entity);
        setViewModalOpen(true);
    };

    return (
        <div className="reservation-history-container mt-4 mb-4">
            <h2 className="entity-title">Historial de Reservaciones</h2>
            <ul className="entity-list">
                {currentItems.map((item) => (
                    <ReservationCard
                        entity={item}
                        onView={() => openViewModal(item)}
                    />
                ))}
            </ul>
            <div className="entity-pagination">
                <button
                    className="btn-pagination"
                    onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                    disabled={currentPage === 1}
                >
                    ← Anterior
                </button>
                <span className="pagination-info">
                    Página {currentPage} de {totalPages}
                </span>
                <button
                    className="btn-pagination"
                    onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                    disabled={currentPage === totalPages}
                >
                    Siguiente →
                </button>
            </div>

            {
                ViewModalOpen && SelectedEntity && (
                    <ReservationHistoryModal
                        entity={SelectedEntity}
                        onClose={() => setViewModalOpen(false)}
                    />
                )
            }
        </div>
    );

};

export default ReservationHistory;