import { Router } from "express";
import { signUp } from "./signup.controller.js";
import myMulter from "../../../services/multer.js";
import { imageValidation } from "../../../validations/imageValidation.js";
import { confirmEmail } from "../confirmEmail/confirmEmail.js";
import { cloudinaryImage } from "../../../services/cloudinary.js";
const signupRoutes = Router();

signupRoutes.post("/uploadImage" , myMulter().single("image") , imageValidation , cloudinaryImage);
signupRoutes.post("/signup" , signUp);
signupRoutes.get("/confirmEmail/:token" , confirmEmail);
 

export default signupRoutes;
