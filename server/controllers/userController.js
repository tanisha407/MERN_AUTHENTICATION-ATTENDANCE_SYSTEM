import userModel from "../models/userModel.js";


export const userData = async (req, res)=> {
    try {
        const userId = req.user.id; // Get user ID from the authenticated request
        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        res.json({ success: true, userData:
            {
                name: user.name,
                isAccountVerified: user.isAccountVerified,
            }
         });
        
    } catch (error) {
        res.json({ success: false, message: error.message });
        
    }
}