import userModel from "../../../DB/models/user/user.model.js";
import jwt from "jsonwebtoken";
import { sendMailToResetPass } from "../../../services/sendEmail.js";

export const forgetPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const emailVerify = await userModel.findOne({ email });
    console.log(emailVerify);
    
    if (!emailVerify) {
      return res
        .status(400)
        .json({ status: "Failed", error: "You have to register!" });
    }

    if (!emailVerify.confirmEmail) {
      return res
        .status(400)
        .json({
          status: "Failed",
          error: "you have to confirm your email first!",
        });
    }

    const token = jwt.sign(
      { id: emailVerify._id, role: emailVerify.role , status: emailVerify.status },
      process.env.key
    );
    sendMailToResetPass(emailVerify.email, token);
    res
      .status(200)
      .json({
        status: "success",
        data: "confirm your email to reset your password",
      });
  } catch (error) {
    res.status(400).json({ status: "Failed", error: error.message });
  }
};
