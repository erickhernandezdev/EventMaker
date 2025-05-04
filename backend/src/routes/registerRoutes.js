import express from "express";
import { postRegister } from "../controllers/registerController.js";

const routerRegister = express.Router();


routerRegister.post("/register", postRegister);


export default routerRegister;
