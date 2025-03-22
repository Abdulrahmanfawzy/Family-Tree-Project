import { Router } from "express";
import { login } from "./login.controller.js";
const loginRoutes = Router();

loginRoutes.post("/login" , login);
 

export default loginRoutes;
