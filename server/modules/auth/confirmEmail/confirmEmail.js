import jwt from "jsonwebtoken";
import userModel from "../../../DB/models/user/user.model.js";

export const confirmEmail = async (req, res) => {
  try {
    const { token } = req.params;
    const decodeToken = jwt.verify(token, process.env.key);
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
    const updateUser = await userModel.findByIdAndUpdate(
      decodeToken.id,
      { confirmEmail: true },
      { new: true }
    );

    res
      .status(200)
      .send("Your Email is confirmed successfully, Now you can login");
  } catch (error) {
    res.status(400).json({ status: "Failed", error: error });
  }
};
