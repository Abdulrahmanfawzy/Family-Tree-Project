import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import signupRoutes from "./modules/auth/signup/signup.routes.js";
import { dbConnection } from "./DB/connection.js";
import loginRoutes from "./modules/auth/login/login.routes.js";
import forgetPassRoutes from "./modules/auth/forgetPassword/forgetPassword.routes.js";
import resetPassRoutes from "./modules/auth/resetPassword/resetPassword.routes.js";
import confirmEmailRoutes from "./modules/auth/confirmEmail/confirmEmail.routes.js";
import profileRoutes from "./modules/profile/profile.routes.js";
dotenv.config();
const server = express();

server.use(cors());

server.use(express.json());
server.use(`${process.env.Base_URL}`, signupRoutes);
server.use(`${process.env.Base_URL}`, loginRoutes);
server.use(`${process.env.Base_URL}`, forgetPassRoutes);
server.use(`${process.env.Base_URL}`, resetPassRoutes);
server.use(`${process.env.Base_URL}`, confirmEmailRoutes);
server.use(`${process.env.Base_URL}`, profileRoutes);

dbConnection();

server.listen(3001 , ()=>{
    console.log("server listened");
})