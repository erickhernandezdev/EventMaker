import express from "express";
import { getProfile } from "../controllers/profileController.js";
import { authenticateJWT } from "../middleware/authenticationJWT.js";

const routerProfile = express.Router();


routerProfile.get("/profile", authenticateJWT, getProfile);


export default routerProfile;
