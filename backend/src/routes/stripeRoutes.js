import express from "express";
import { createPaymentController } from "../controllers/stripeController.js";

const router = express.Router();

router.post("/payment-intent", createPaymentController);

export default router;
