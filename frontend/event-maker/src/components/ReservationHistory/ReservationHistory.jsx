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
    const [serviciosMap, setServiciosMap] = useState(new Map());
    const [salasMap, setSalasMap] = useState(new Map());
    const itemsPerPage = 5;

    useEffect(() => {
        const fetchData = async () => {
            try {

                const data = await getReservations();
                const { reservas = [], servicios = [], salas = [] } = data;

                if (reservas.length === 0) {
                    console.log("Está vacío");
                    setEntities([]);
                } else {
                    const mapped = reservas.map((t) => ({
                        ...t,
                        id: t.ID_RESERVACION,
                        fecha_inicio: new Date(t.FECHA_INICIO).toLocaleTimeString('en-US', {
                            hour: '2-digit', minute: '2-digit', hour12: true
                        }),
                        fecha_fin: new Date(t.FECHA_FINAL).toLocaleTimeString('en-US', {
                            hour: '2-digit', minute: '2-digit', hour12: true
                        })
                    }));
                    setEntities(mapped);
                    console.log("MAPEO:", mapped);
                }

                // Mapear servicios por ID_RESERVACION
                const serviciosMap = new Map();
                servicios.forEach(servicio => {
                    const id = servicio.ID_RESERVACION;
                    if (!serviciosMap.has(id)) {
                        serviciosMap.set(id, []);
                    }
                    serviciosMap.get(id).push(servicio);
                });
                setServiciosMap(serviciosMap);

                // Mapear salas por ID_RESERVACION
                console.log("SALAS:", salas);
                const salasMap = new Map();
                salas.forEach(sala => {
                    const id = sala.ID_RESERVACION;
                    if (!salasMap.has(id)) {
                        salasMap.set(id, []);
                    }
                    salasMap.get(id).push(sala);
                });
                setSalasMap(salasMap);
                console.log("SALAS MAP:", salasMap);
                console.log("SALAS MAP GET:", salasMap.get(82));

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
        <div className="w-80 p-4 bg-light rounded shadow-sm mt-3 mb-5">
            <h2 className="fw-bold fs-3" style={{ paddingTop: "0rem" }}>Historial de Reservaciones</h2>
            <div className="reservation-history-container mt-8 mb-8" style={{ width: "40rem", margin: "0 auto" }}>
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
                            rooms={salasMap.get(SelectedEntity.id) || []}
                            services={serviciosMap.get(SelectedEntity.id) || []}
                        />
                    )
                }
            </div >
        </div>
    );

};

export default ReservationHistory;