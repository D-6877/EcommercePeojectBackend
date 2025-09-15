import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';

export const auth = async (req, res, next) => {
    try {

        const token = req.header('Authorization')  // write same as in  header

        if (!token) {
            return res.status(400).json({
                message: "Login first"
            })
        }

        const decode = jwt.verify(token, process.env.JWT_SECRET_KEY);

        const id = decode.userId;
        const user = await User.findById(id);

        if (!user) {
            return res.status(400).json({
                message: "User not found"
            })
        }
        req.user = user;

        next();

    } catch (error) {
        return res.status(500).json({
            message: "Error from auth middleware",
            error: error.message
        })
    }
}