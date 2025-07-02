import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Modal from "react-bootstrap/Modal";
import { Button, Form } from "react-bootstrap";
import Loading from "../Loading/Loading";
import useCarrito from "../../pages/Carrito/useCarrito";
import { Link } from "react-router-dom";
import "./modal_payment.css";
import {
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
} from "@stripe/react-stripe-js";
import { useStripe, useElements } from "@stripe/react-stripe-js";
import { createPaymentIntent } from "../../api/stripe";
import CheckLogo from "../../assets/imgs/CheckLogo.jpeg";
import ErrorLogo from "../../assets/imgs/ErrorLogo.jpeg";
import {postRealizarReserva} from "../../api/reserva"

function transformarReservaParaAPI(reserva) {
  if (!reserva) throw new Error("Reserva inválida");

  const {
    idPersona,
    date,
    startTime,
    endTime,
    roomsId = [],
    serviciesId = [],
    idTipoEvento
  } = reserva[0];

  // Crear objetos Date válidos
  const fechaInicio = new Date(`${date}T${startTime}:00`);
  const fechaFinal = new Date(`${date}T${endTime}:00`);

  // Formatear salas
  const salas = roomsId.map(id => ({ ID_SALA: id }));

  // Formatear servicios
  const servicios = serviciesId.map(id => ({ ID_SERVICIO: id, CANTIDAD: 1 }));

  // Devolver el objeto en el formato correcto
  return {
    idPersona,
    fechaInicio,
    fechaFinal,
    salas,
    servicios,
    idTipoEvento
  };
}


function PaymentModal({ onClose }) {
  const stripe = useStripe();
  const elements = useElements();
  const {
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitted },
  } = useForm();

  const [cardComplete, setCardComplete] = useState({
    number: false,
    expiry: false,
    cvc: false,
  });

  const [payment_loaded, setPaymentLoaded] = useState(false);
  const [showFinalMessage, setShowFinalMessage] = useState(false);
  const [successfulPayment, setSuccessfulPayment] = useState(false);
  const [finalMessage, setFinalMessage] = useState("");
  const { cart: cartItems, addItem, removeItem, clearCart } = useCarrito();

  const CARD_ELEMENT_OPTIONS = {
    style: {
      base: {
        color: "#000",
        fontSize: "16px",
        fontFamily: "'Helvetica Neue', Helvetica, sans-serif",
        "::placeholder": {
          color: "#a0a0a0",
          fontWeight: "400",
          fontSize: "16px",
        },
      },
      invalid: {
        color: "#dc3545",
      },
    },
  };

  const handleCardNumberChange = (event) => {
    if (event.error) {
      setError("cardNumber", { type: "manual", message: event.error.message });
    } else {
      clearErrors("cardNumber");
    }
    setCardComplete((prev) => ({ ...prev, number: event.complete }));
  };

  const handleCardExpiryChange = (event) => {
    if (event.error) {
      setError("cardExpiry", { type: "manual", message: event.error.message });
    } else {
      clearErrors("cardExpiry");
    }
    setCardComplete((prev) => ({ ...prev, expiry: event.complete }));
  };

  const handleCardCvcChange = (event) => {
    if (event.error) {
      setError("cardCvc", { type: "manual", message: event.error.message });
    } else {
      clearErrors("cardCvc");
    }
    setCardComplete((prev) => ({ ...prev, cvc: event.complete }));
  };

  const onSubmit = async () => {
    if (!cardComplete.number) {
      setError("cardNumber", {
        type: "manual",
        message: "Número de tarjeta incompleto",
      });
      return;
    }
    if (!cardComplete.expiry) {
      setError("cardExpiry", {
        type: "manual",
        message: "Fecha de vencimiento incompleta",
      });
      return;
    }
    if (!cardComplete.cvc) {
      setError("cardCvc", { type: "manual", message: "Código CVC incompleto" });
      return;
    }

    try {
      const clientSecret = await createPaymentIntent(5000);
      setPaymentLoaded(true);

      const confirmResult = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardNumberElement),
        },
      });

      if (confirmResult.error) {
        setSuccessfulPayment(false);
        setFinalMessage(`Error al confirmar pago: ${confirmResult.error.message}`);
      } else if (confirmResult.paymentIntent.status === "succeeded") {
        try {
          const datosTransformados = transformarReservaParaAPI(cartItems);
          await postRealizarReserva(
            datosTransformados.idPersona,
            datosTransformados.fechaInicio,
            datosTransformados.fechaFinal,
            datosTransformados.salas,
            datosTransformados.servicios,
            datosTransformados.idTipoEvento
          );
          clearCart();
          setSuccessfulPayment(true);
          setFinalMessage("Pago realizado con éxito");
        } catch (err) {
          console.error(err);
          setSuccessfulPayment(false);
          setFinalMessage("El pago fue exitoso, pero ocurrió un error al guardar la reserva.");
        }
      } else {
        setSuccessfulPayment(false);
        setFinalMessage("El pago no fue completado.");
      }
    } catch (err) {
      console.error(err);
      setSuccessfulPayment(false);
      setFinalMessage("Error inesperado al procesar el pago.");
    } finally {
      setPaymentLoaded(false); 
      setShowFinalMessage(true);
    }
  };

  return (
    <Modal show onHide={onClose} backdrop="static" keyboard={false} centered>
      {!payment_loaded && !showFinalMessage && (
        <Modal.Header closeButton className="pay-modal-header">
          <Modal.Title>Agregar Tarjeta</Modal.Title>
        </Modal.Header>
      )}

      <Modal.Body className="pay-modal-body">
        {showFinalMessage ? (
          <div className="delete-loading-wrapper">
            <img
              src={successfulPayment ? CheckLogo : ErrorLogo}
              alt="Payment Status"
              className="payment-status-logo"
            />
            <p className="add-modal-message">{finalMessage}</p>
          </div>
        ) : payment_loaded ? (
          <div className="delete-loading-wrapper">
            <p className="add-modal-message">Realizando el pago...</p>
            <Loading />
          </div>
        ) : (
          <Form
            className="pay-full-form"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            <Form.Group controlId="cardNumber" className="pay-form-group">
              <Form.Label className="fs-6">Número de tarjeta *</Form.Label>
              <CardNumberElement
                options={{
                  ...CARD_ELEMENT_OPTIONS,
                  placeholder: "1234 1234 1234 1234",
                }}
                className="form-control"
                onChange={handleCardNumberChange}
              />
              {isSubmitted && errors.cardNumber && (
                <Form.Text className="text-danger">
                  {errors.cardNumber.message}
                </Form.Text>
              )}
            </Form.Group>

            <div className="row">
              <Form.Group controlId="cardExpiry" className="pay-form-group col">
                <Form.Label className="fs-6">Fecha de vencimiento *</Form.Label>
                <CardExpiryElement
                  options={{
                    ...CARD_ELEMENT_OPTIONS,
                    placeholder: "MM / AA",
                  }}
                  className="form-control"
                  onChange={handleCardExpiryChange}
                />
                {isSubmitted && errors.cardExpiry && (
                  <Form.Text className="text-danger">
                    {errors.cardExpiry.message}
                  </Form.Text>
                )}
              </Form.Group>

              <Form.Group controlId="cardCvc" className="pay-form-group col">
                <Form.Label className="fs-6">CVV *</Form.Label>
                <CardCvcElement
                  options={{
                    ...CARD_ELEMENT_OPTIONS,
                    placeholder: "123",
                  }}
                  className="form-control"
                  onChange={handleCardCvcChange}
                />
                {isSubmitted && errors.cardCvc && (
                  <Form.Text className="text-danger">
                    {errors.cardCvc.message}
                  </Form.Text>
                )}
              </Form.Group>
            </div>
          </Form>
        )}
      </Modal.Body>

      {!payment_loaded && (
        <Modal.Footer className="pay-modal-buttons">
          {showFinalMessage ? (
            successfulPayment ? (
              <Link to="/" className="link-pay-primary" onClick={onClose}>
                Ir a inicio
              </Link>
            ) : (
              <Button
                variant="pay-primary"
                onClick={() => {
                  onClose();
                }}
              >
                Intentar de nuevo
              </Button>
            )
          ) : (
            <Button
              variant="pay-primary"
              onClick={() => document.querySelector("form").requestSubmit()}
            >
              Pagar
            </Button>
          )}
        </Modal.Footer>
      )}
    </Modal>
  );
}

export default PaymentModal;
