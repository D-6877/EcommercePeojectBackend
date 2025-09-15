import User from '../models/user.model.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

//user register
export const register = async (req, res) => {
    try {

        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required...😢",
                success: false,
            })
        }

        const exitingUser = await User.findOne({ email });

        if (exitingUser) {
            return res.status(400).json({
                message: "User already exists...😢",
                success: false,
            })
        }
        const hashPassword = await bcrypt.hash(password, 10);

        const user = new User({ name, email, password: hashPassword });

        await user.save();
        return res.status(200).json({
            message: "Register Successfully...😍",
            success: true,
            user
        })

    } catch (error) {
        res.status(200).json({
            message: `Error from register controller...😢`,
            error: error.message
        })

    }
}


//user login
export const login = async (req, res) => {
    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "All fields are required...😢"
            })
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "User not found...😢",
                success: false
            })
        }

        const verifyPassword = await bcrypt.compare(password, user.password);

        if (!verifyPassword) {
            return res.status(400).json({
                message: "Invalid credential...😢"
            })
        }

        const token = jwt.sign(
            {
                userId: user._id
            },
            process.env.JWT_SECRET_KEY,
            {
                expiresIn: '24h'
            }
        )

        res.status(200).json({
            message: `Welcome ${user.name}`,
            success: true,
            user,
            token
        })


    } catch (error) {
        res.status(200).json({
            message: `Error from login controller...😢`,
            error: error.message
        })
    }
}


//get all users
export const allUsers = async (req, res) => {
    try {
        const users = await User.find().sort({ createdAt: -1 });
        res.status(200).json(users)

    } catch (error) {
        res.status(200).json({
            message: `Error from get all user controller...😢`,
            error: error.message
        })
    }
}


//profile fetch
export const profile = async (req, res) => {
    res.status(200).json({
        user: req.user
    })
}