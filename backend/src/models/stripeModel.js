import Stripe from "stripe";
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function createPaymentIntentModel(amount, currency = "usd") {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency,
      payment_method_types: ["card"],
    });

    return paymentIntent;
  } catch (error) {
    throw error;
  }
}
