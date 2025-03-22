import userModel from "../../../DB/models/user/user.model.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const emailVerify = await userModel.findOne({ email });

    if (!emailVerify) {
      return res
        .status(400)
        .json({ status: "Failed", error: "You have to registered first!" });
    }

    const verifyPass = bcryptjs.compareSync(password, emailVerify.password);
    if (!verifyPass) {
      return res
        .status(400)
        .json({ status: "Failed", error: "Password is wrong" });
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
      { id: emailVerify._id, role: emailVerify.role , status: emailVerify.status},
      process.env.key
    );

    if(emailVerify.status == "pending"){
      return res.status(400).json({ status: "error", error: "Admin should approve your email first"});
    }
    if(emailVerify.status == "declined"){
      return res.status(400).json({ status: "error", error: "Admin declined your email"});
    }

    res.status(200).json({ status: "success", data: "welcome to your family tree" , token: token});
  } catch (error) {
    res.status(400).json({ status: "Failed", error: error.message });
  }
};
