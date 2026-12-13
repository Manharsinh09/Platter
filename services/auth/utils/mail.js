import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();
const transporter = nodemailer.createTransport({
    service: "Gmail",
    port: 465,
    secure: true,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

export const sendOtpMail = async (to, otp) => {
    await transporter.sendMail({
        from: process.env.SMTP_USER,
        to,
        subject: "Reset Password",
        html: `<p> your OTP for Password reset is ${otp} <br> it will expire in 5 minutes </p>`
    })
}