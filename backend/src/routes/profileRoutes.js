import express from "express";
import { getProfile, getReservations, putDeactivateUser, putUpdateUser, putUpdatePassword } from "../controllers/profileController.js";
import { authenticateJWT } from "../middleware/authenticationJWT.js";
import { authenticateClient } from "../middleware/authenticationRole.js";

const routerProfile = express.Router();


routerProfile.get("/profile", authenticateJWT, getProfile);
routerProfile.post("/profile/deactivate", authenticateJWT, authenticateClient, putDeactivateUser);
routerProfile.put("/profile/modify", authenticateJWT, putUpdateUser);
routerProfile.put("/profile/change_password", authenticateJWT, putUpdatePassword);
routerProfile.get("/profile/reservations", authenticateJWT, getReservations);

export default routerProfile;
