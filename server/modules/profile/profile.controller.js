import userModel from "../../DB/models/user/user.model.js";
import bcyptjs from "bcryptjs";

export const getUser = async(req,res)=>{
    try {

        const id = req.userId;
        const user = await userModel.findById(id).select("-password");

        if(!user){
            return res.status(400).json({status: "Failed" , error: "User is not found"});
        }
        res.status(200).json({status: "success" , data: user});
    } catch (error) {
        res.status(400).json({status: "Failed" , error: error.message});
    }
}


export const profile = async (req, res) => {
    try {
        const id = req.userId;
        
        // Filter out undefined fields
        const updateData = Object.fromEntries(
            Object.entries(req.body).filter(([_, value]) => value !== undefined || value !== "")
        );
        
        console.log(updateData);
        
        const userUpdate = await userModel.findByIdAndUpdate(id, updateData, { new: true });

        
        res.status(200).json({ status: "success", data: userUpdate });

    } catch (error) {
        res.status(400).json({ status: "failed", error: error.message });
    }
};

export const changePassword = async (req, res) => {
    try {
        const id = req.userId;
        const {password , newPassword} = req.body;

        const unHashPass = bcyptjs.compareSync(password , +process.env.pass_SALT);

        if(!unHashPass){
            return res.status(400).json({status: "Failed" , error: "password is wrong"});
        }

        const hashNewPass = bcyptjs.hashSync(newPassword , +process.env.pass_SALT);
        const userUpdatePass = await userModel.findByIdAndUpdate(id , {password: hashNewPass});
        res.status(200).json({ status: "success", data: "password is updated successfully" });
    } catch (error) {
        res.status(400).json({ status: "failed", error: error.message });
    }
};
