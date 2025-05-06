import express from "express";
import { getProfile, putDeactivateUser } from "../controllers/profileController.js";
import { authenticateJWT } from "../middleware/authenticationJWT.js";
import { authenticateClient } from "../middleware/authenticationRole.js";

const routerProfile = express.Router();


routerProfile.get("/profile", authenticateJWT, getProfile);
routerProfile.post("/profile/deactivate", authenticateJWT, authenticateClient, putDeactivateUser);


export default routerProfile;
