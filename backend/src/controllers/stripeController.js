import { createPaymentIntentModel } from "../models/stripeModel.js";

export const createPaymentController = async (req, res) => {
  const { amount } = req.body;

  try {
    const paymentIntent = await createPaymentIntentModel(amount);

    res.json({
      clientSecret: paymentIntent.client_secret,
      status: paymentIntent.status,
    });
  } catch (error) {
    console.error("Error creando PaymentIntent:", error);
    res.status(500).json({ error: error.message });
  }
};
