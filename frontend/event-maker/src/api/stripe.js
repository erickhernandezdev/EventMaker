// stripeService.js
import axiosInstance from "./axiosInstance";

export async function createPaymentIntent(amount) {
  const response = await axiosInstance.post("/payment-intent", {
    amount,
  });
  return response.data.clientSecret;
}
