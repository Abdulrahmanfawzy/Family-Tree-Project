import {Router} from "express"
import { changePassword, getUser, profile } from "./profile.controller.js";
import authValidation from "../../validations/authValidation/authValidation.js";

const profileRoutes = Router();

profileRoutes.get(`/profile/account` , authValidation , getUser);
profileRoutes.put(`/profile/account` , authValidation , profile);
profileRoutes.patch(`/profile/changePassword` , authValidation , changePassword);


export default profileRoutes;