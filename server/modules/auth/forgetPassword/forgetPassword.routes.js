import { Router } from "express";
import { forgetPassword } from "./forgetPassword.controller.js";
const forgetPassRoutes = Router();

forgetPassRoutes.post("/forgetPassword" , forgetPassword);
 

export default forgetPassRoutes;
