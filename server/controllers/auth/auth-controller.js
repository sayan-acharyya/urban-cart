
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import User from "../../models/User.js";

const register = async (req, res) => {

    const { userName, email, password } = req.body;
    try {
        if (!userName || !email || !password) {
            return res.status(500).json({
                success: false,
                message: "Fill all the feilds"
            })
        }
        const checkUser = await User.findOne({ email });
        if (checkUser)
            return res.json({
                success: false,
                message: "User Already exists with the same email! Please try again",
            });

        const hashPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            userName,
            email,
            password: hashPassword
        })

        await newUser.save();
        res.status(200).json({
            success: true,
            message: "Registration successful",
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "some error occured"
        })
    }
}


const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        if (!email || !password) {
            return res.status(500).json({
                success: false,
                message: "Fill all the feilds"
            })
        }
        const checkUser = await User.findOne({ email });
        if (!checkUser)
            return res.json({
                success: false,
                message: "Invalid user or Password",
            });
        const checkPasswordMatch = await bcrypt.compare(password, checkUser.password);
        if (!checkPasswordMatch) {
            return res.json({
                success: false,
                message: "Invalid user or Password",
            });
        }

        const token = jwt.sign(
            {
                id: checkUser._id,
                role: checkUser.role,
                email: checkUser.email,
                userName: checkUser.userName,
            },
            "CLIENT_SECRET_KEY",
            { expiresIn: "60m" }
        );

        res.cookie("token", token, { httpOnly: true, secure: false }).json({
            success: true,
            message: "Logged in successfully",
            user: {
                email: checkUser.email,
                role: checkUser.role,
                id: checkUser._id,
                userName: checkUser.userName,
            },
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "some error occured"
        })
    }
}

const logoutUser = (req, res) => {
    res.clearCookie("token").json({
        success: true,
        message: "Logged out successfully!",
    });
};


const authMiddleware = async (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized user!"
        })
    }

    try {
        const decode = jwt.verify(token, 'CLIENT_SECRET_KEY');
        req.user = decode;
        next();

    } catch (error) {
        res.status(401).json({
            success: false,
            message: "Unauthorised user!",
        });
    }
}

const addAdmin = async (req, res) => {
    const { userName, email, password } = req.body;
    try {
        if (!userName || !email || !password) {
            return res.status(500).json({
                success: false,
                message: "Fill all the feilds"
            })
        }
        const checkUser = await User.findOne({ email });
        if (checkUser)
            return res.json({
                success: false,
                message: "Admin Already exists with the same email! Please try again",
            });

        const hashPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            userName,
            email,
            password: hashPassword,
            role: "admin"
        })

        await newUser.save();
        res.status(200).json({
            success: true,
            message: "Admin Registration successful",
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "some error occured"
        })
    }
}

export { register, login, logoutUser, authMiddleware, addAdmin };