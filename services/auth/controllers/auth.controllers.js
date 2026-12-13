import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import genToken from "../utils/token.js"
import { sendOtpMail } from "../utils/mail.js"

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
        return res.status(400).json({ message: "signup error" });
    }
}

export const Signin = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({ message: "user not found" });
        }
        const pasMatch = await bcrypt.compare(password, user.password);

        if (!pasMatch) {
            return res.status(401).json({ message: "enter valid data" });
        }

        const token = await genToken({ userId: user._id });
        res.cookie("token", token, {
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.status(200).json(user);

    } catch (error) {
        return res.status(401).json({ message: "signin error" });
    }
}

export const Signout = (req, res) => {
    try {
        res.clearCookie("token");
        res.status(200).json({ message: "Logout sucesfully" });
    } catch (error) {
        return res.status(500).json({ messsage: "logout error" });
    }
}

export const GoogleAuth = async (req, res) => {
    try {

        const { fullname, email, role } = req.body;
        let user = await User.findOne({ email });
        if (!user) {
            user = await User.create({ fullname, email, role });
        }
        const token = await genToken({ userId: user._id });

        res.cookie("token", token, {
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.status(201).json({ message: "google auth succesfuly" });
    } catch (error) {
        return res.status(500).json({ message: "google auth error" });
    }
}


export const SendOtp = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(500).json({ message: "User not found" });
        }
        const otp = Math.floor(1000 + Math.random() * 90000);

        user.otp = otp;
        user.otpExpired = Date.now() + 5 * 60 * 1000;
        await user.save();
        sendOtpMail(email, otp);
        return res.status(200).json({ message: "otp send succesfully" });

    } catch (error) {
        return res.status(500).json({ message: "otp send error" });
    }
}

export const VerifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;
        const user = await User.findOne({ email });
        if (!user || user.otp != otp || user.otpExpired < Date.now()) {
            return res.status(400).json("otp verify faild");
        }

        user.otpVerified = true;
        user.otp = undefined;
        user.otpExpired = undefined;

        return res.status(200).json({ message: "otp verifyed" });

    } catch (error) {
        return res.status(500).json({ message: "otp not verifyed" });
    }
}

export const ResetPassword = async (req, res) => {

    try {
        const { email, pass } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: "user not found" });
        }
        const hashpass = await bcrypt.hash(pass, 10);
        user.otpVerified = false;
        user.password = hashpass;
        await user.save();
        return res.status(200).json({ message: "password reset sucesfully" });

    } catch (error) {
        return res.status(500).json({ message: "password reset error" });
    }
}