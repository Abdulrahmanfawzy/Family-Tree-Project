import userModel from "../../../DB/models/user/user.model.js";
import bcryptjs from "bcryptjs";
import { sendMail } from "../../../services/sendEmail.js";
import jwt from "jsonwebtoken";

export const signUp = async (req, res) => {
  try {
    const { firstName, lastName, email, password, repassword, profileImage } =
      req.body;

      if(profileImage == null){
        return res.status(400).json({status: "Failed" , error: "Image is required !"})
      }

    if (password == repassword) {
      const hash = bcryptjs.hashSync(password, +process.env.pass_SALT);
      const user = await userModel.findOne({email});

      if(user){
        return res.status(400).json({status: "Failed" , error: "Email is registered before!"})
      }

      const addUser = await userModel({
        firstName,
        lastName,
        email,
        password: hash,
        profileImage,
      });
      const userSaved = await addUser.save();
      const token = jwt.sign({ id: userSaved._id }, process.env.key);
      sendMail(email, token);
      res
        .status(200)
        .json({
          status: "success",
          data: "your account is created successfully, please confirm your email",
        });
    } else {
      res.status(400).json({
        status: "Failed",
        error: "Password and Repassword is not match",
      });
    }
  } catch (error) {
    res.status(400).json({ status: "Failed", error: error });
  }
};
