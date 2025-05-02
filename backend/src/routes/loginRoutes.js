import express from "express";
import { postLogin } from "../controllers/loginController.js";

const routerLogin = express.Router();

//router.get("/login", getUserById);
//routerLogin.get("/login", (req, res) => {
//res.status(200).send('<h1>login</h1>')
//});


routerLogin.post("/login", postLogin);


export default routerLogin;
