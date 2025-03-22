import { Router } from "express";
import { confirmEmail } from "./confirmEmail.js";
const confirmEmailRoutes = Router();

confirmEmailRoutes.get("/confirmEmail/:token" , confirmEmail);
 

export default confirmEmailRoutes;
