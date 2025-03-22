import jwt from "jsonwebtoken";
import userModel from "../../../DB/models/user/user.model.js";
import bcryptjs from "bcryptjs";


export const resetPassword = async (req, res) => {
  try {
    const { password , confirmPassword } = req.body;
    const {token} = req.params;

    if(password == confirmPassword){
    
        const decodeToken = jwt.verify(token, process.env.key);
        console.log(decodeToken);
        
        if (!decodeToken) {
            return res
              .status(400)
              .json({ status: "Failed", error: "Token is invalid" });
          }

          const user = await userModel.findById(decodeToken.id);
          if (!user) {
            return res
              .status(400)
              .json({ status: "Failed", error: "User is not found" });
          }

          const hashPass = bcryptjs.hashSync(password , +process.env.pass_SALT);

          const updatePass = await userModel.findByIdAndUpdate(user._id , {password: hashPass} , {new: true});

          if(user.status == "pending"){
            return res.status(200).json({status: "success" , data: "password updated successfully, an admin will review your request"});
          }
          if(user.status == "decline"){
            return res.status(200).json({status: "success" , data: "password updated successfully, an admin declined your request"});
          }

          return res.status(200).json({status: "success" , data: "password updated successfully" ,enter: true});

    }else{
        res.status(400).json({status: "Failed" , data: "Password is not match confirm password"});
    }

  } catch (error) {
    res.status(400).json({ status: "Failed", error: error });
  }
};
