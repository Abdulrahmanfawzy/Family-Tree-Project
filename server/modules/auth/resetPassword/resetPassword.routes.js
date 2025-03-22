import { Router } from "express";
import { resetPassword } from "./resetPassword.controller.js";
const resetPassRoutes = Router();

resetPassRoutes.post("/resetPass/:token" , resetPassword);
 

export default resetPassRoutes;
