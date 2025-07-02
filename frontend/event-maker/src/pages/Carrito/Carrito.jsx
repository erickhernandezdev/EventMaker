import useCarrito from "./useCarrito";
import React, { useState } from "react";
import "./Carrito.css";
import salaImage from "../../assets/imgs/sala1.jpg";
import PaymentModal from "../../components/modal_payment/modal_payment";

const Carrito = () => {
  const { cart: cartItems, addItem, removeItem, clearCart } = useCarrito();
  const [PaymentModalOpen, setPaymentModalOpen] = useState(false);
  const baseId = Date.now();

  const formatPrice = (price) => {
    return `₡${price.toLocaleString()}`;
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + item.price, 0);
  };

  // Esto se debe eliminar cuando se integre
  // la funcionalidad de agregar reservas reales
  const handleAgregarReserva = () => {
    const nuevaReserva = {
      id: baseId,
      date: "1 de julio del 2025",
      startTime: "2:00 p.m",
      endTime: "4:00 p.m",
      rooms: ["Sala Real"],
      services: ["Decoración"],
      price: 75000,
    };

    const nuevaReservaDos = {
      id: baseId + 1,
      date: "5 de agosto del 2025",
      startTime: "3:00 p.m",
      endTime: "6:00 p.m",
      rooms: ["Sala Nova"],
      services: ["Catering"],
      price: 82000,
    };

    addItem(nuevaReserva);
    addItem(nuevaReservaDos);
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <div className="empty-cart">
          <div className="empty-cart-icon">
            <svg
              className="cart-icon"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5 6m0 0h9"
              />
            </svg>
          </div>
          <h2 className="empty-cart-title">Tu carrito está vacío</h2>
          <p className="empty-cart-text">
            No tienes reservaciones en tu carrito actualmente.
          </p>
          <button onClick={handleAgregarReserva} className="explore-btn">
            Explorar eventos
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-layout">
        <div className="cart-items-section">
          <div className="cart-header">
            <h1 className="cart-title">Tu carrito</h1>
            <span className="cart-count">{cartItems.length} reservaciones</span>
          </div>

          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="item-content">
                  <img
                    src={salaImage}
                    alt="Sala de eventos"
                    className="item-image"
                  />

                  <div className="item-details">
                    <div className="item-info">
                      <div className="item-info-left">
                        <p className="item-field">
                          <span className="field-label">Fecha:</span>{" "}
                          {item.date}
                        </p>
                        <p className="item-field">
                          <span className="field-label">Horario inicial:</span>{" "}
                          {item.startTime}
                        </p>
                        <p className="item-field">
                          <span className="field-label">Hora final:</span>{" "}
                          {item.endTime}
                        </p>

                        <div className="item-section">
                          <p className="field-label">Salas:</p>
                          <ul className="item-list">
                            {item.rooms.map((room, index) => (
                              <li key={index}>{room}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="item-section">
                          <p className="field-label">Servicios:</p>
                          <ul className="item-list">
                            {item.services.map((service, index) => (
                              <li key={index}>{service}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="item-info-right">
                        <div className="item-price">
                          {formatPrice(item.price)}
                        </div>

                        <div className="item-actions">
                          <button
                            onClick={() => removeItem(item.id)}
                            className="action-btn eliminate-btn"
                          >
                            Eliminar
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button onClick={clearCart} className="clear-cart-btn">
            Vaciar carrito
          </button>
        </div>

        <div className="summary-section">
          <div className="summary-card">
            <h2 className="summary-title">Resumen de compra</h2>

            <div className="summary-items">
              {cartItems.map((item, index) => (
                <div key={item.id} className="summary-item">
                  <span>Reservación {index + 1}</span>
                  <span className="summary-price">
                    {formatPrice(item.price)}
                  </span>
                </div>
              ))}

              <hr className="summary-divider" />

              <div className="summary-total">
                <span>Total</span>
                <span>{formatPrice(getTotalPrice())}</span>
              </div>
            </div>

            <button
              className="pay-btn"
              onClick={() => setPaymentModalOpen(true)}
            >
              Pagar
            </button>
          </div>
        </div>
      </div>
      {PaymentModalOpen && (
        <PaymentModal onClose={() => setPaymentModalOpen(false)} />
      )}
    </div>
  );
};

export default Carrito;
