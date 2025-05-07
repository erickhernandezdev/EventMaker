import express from "express";
import { getProfile, putDeactivateUser, putUpdateUser, putUpdatePassword } from "../controllers/profileController.js";
import { authenticateJWT } from "../middleware/authenticationJWT.js";
import { authenticateClient } from "../middleware/authenticationRole.js";

const routerProfile = express.Router();


routerProfile.get("/profile", authenticateJWT, getProfile);
routerProfile.post("/profile/deactivate", authenticateJWT, authenticateClient, putDeactivateUser);
routerProfile.post("/profile/modify", authenticateJWT, authenticateClient, putUpdateUser);
routerProfile.post("/profile/change_password", authenticateJWT, putUpdatePassword);


export default routerProfile;
