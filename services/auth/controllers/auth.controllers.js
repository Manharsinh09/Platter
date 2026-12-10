import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import genToken from "../utils/token.js"

export const Signup = async (req, res) => {
    try {
        const { fullname, email, mobile, password, role } = req.body;

        const user = await User.findOne({ email });

        if (user) {
            return res.status(401).json({ message: "user alrady exits" });
        }

        if (mobile.length < 10) {
            return res.status(400).json({ message: "enter valid mobile number" });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "password at least 6 charector" });
        }

        const haspassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            fullname,
            email,
            mobile,
            password: haspassword,
            role
        })

        const token = await genToken({ userId: newUser._id });

        res.cookie("token", token, {
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.status(201).json(newUser);

    } catch (error) {
        console.log("signup error");
        return res.status(400).json(`signup error ${error}`);
    }
}


export const Signin = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json("No User Found");
        }
        const pasMatch = await bcrypt.compare(password, user.password);

        if (!pasMatch) {
            return res.status(200).json("Enter valid data");
        }

        const token = await genToken({ userId: user._id });
        res.cookie("token", token, {
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.status(200).json(user);

    } catch (error) {
        return res.status(401).json(`sign in error ${error}`);
    }
}

export const Signout = (req, res) => {
    try {
        res.clearCookie("token");
        res.status(200).json("Logout sucesfully");
    } catch (error) {
        return res.status(500).json("logout error");
    }
}