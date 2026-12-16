import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
export const ForgotPassword = () => {

    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [otp, setOtp] = useState("");
    const [step, setStep] = useState(1);
    const baseUrl = import.meta.env.VITE_SERVER_URL;

    const handleSendOtp = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(`${baseUrl}/api/auth/send-otp`,
                { email },
                { withCredentials: true }
            )
            if (res.status == 200) {
                setStep(2);
            }
            else {
                alert("Invalid Email");
            }
        } catch (error) {
            console.log(error);
        }
    }

    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(`${baseUrl}/api/auth/verify-otp`,

                { email, otp },
                { withCredentials: true }
            )

            if (res.status == 200) {
                setStep(3);
            }
        } catch (error) {
            alert("Invalid OTP");
            console.log(error);
        }
    }

    const handleUpdatePass = async (e) => {
        e.preventDefault();
        if (password.length < 6) {
            alert("Invalid password format");
            return;
        }
        try {
            const res = await axios.post(`${baseUrl}/api/auth/send-otp`,
                { email, password },
                { withCredentials: true }
            )

            if (res.status == 200) {
                navigate("/");
            }

        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div className="w-screen h-screen flex justify-center items-center px-6 md:px-12 bg-background text-foreground">

            {
                step == 1 &&
                <div className="w-full sm:w-2/4 lg:w-1/3 py-6 flex flex-col bg-surface border border-border rounded-xl shadow-card">
                    <h1 className="pb-2 text-xl md:text-2xl lg:text-3xl text-center font-bold  text-primary">Welcome to Platter</h1>

                    <form className="px-6 lg:px-10 felx flex-col justify-center item-center ">

                        <div className="py-1 md:py-2 flex flex-col ">
                            <label htmlFor="email" className="text-sm md:text-base mb-1 font-semibold text-foreground">Email</label>
                            <input type="text" placeholder="Enter Email" className="w-full border-2 border-border-strong text-foreground rounded-sm px-2 py-1 md:py-2 outline-none focus:border-primary focus:bg-surface"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div className="py-3 flex justify-center">
                            <button type="submit" className="text-sm md:text-base w-full bg-primary hover:bg-primary-hover text-primary-foreground rounded-sm p-2 font-semibold"
                                onClick={handleSendOtp}
                            >Send OTP </button>
                        </div>
                    </form>
                </div >
            }

            {
                step == 2 &&
                <div className="w-full sm:w-2/4 lg:w-1/3 py-6 flex flex-col bg-surface border border-border rounded-xl shadow-card">
                    <h1 className="pb-2 text-xl md:text-2xl lg:text-3xl text-center font-bold  text-primary">Welcome to Platter</h1>

                    <form className="px-6 lg:px-10 felx flex-col justify-center item-center ">

                        <div className="py-1 md:py-2 flex flex-col ">
                            <label htmlFor="email" className="text-sm md:text-base mb-1 font-semibold text-foreground">OTP</label>
                            <input type="text" placeholder="Enter OTP" className="w-full border-2 border-border-strong text-foreground rounded-sm px-2 py-1 md:py-2 outline-none focus:border-primary focus:bg-surface"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                            />
                        </div>

                        <div className="py-3 flex justify-center">
                            <button type="submit" className="text-sm md:text-base w-full bg-primary hover:bg-primary-hover text-primary-foreground rounded-sm p-2 font-semibold"
                                onClick={handleVerifyOtp}
                            >Verify OTP </button>
                        </div>
                    </form>
                </div >
            }

            {
                step == 3 &&
                <div className="w-full sm:w-2/4 lg:w-1/3 py-6 flex flex-col bg-surface border border-border rounded-xl shadow-card">
                    <h1 className="pb-2 text-xl md:text-2xl lg:text-3xl text-center font-bold  text-primary">Welcome to Platter</h1>

                    <form className="px-6 lg:px-10 felx flex-col justify-center item-center ">

                        <div className="py-1 md:py-2 flex flex-col ">
                            <label htmlFor="password" className="text-sm md:text-base mb-1 font-semibold text-foreground">Password</label>
                            <input type="text" placeholder="Enter Password" className="w-full border-2 border-border-strong text-foreground rounded-sm px-2 py-1 md:py-2 outline-none focus:border-primary focus:bg-surface"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <div className="py-3 flex justify-center">
                            <button type="submit" className="text-sm md:text-base w-full bg-primary hover:bg-primary-hover text-primary-foreground rounded-sm p-2 font-semibold"
                                onClick={handleUpdatePass}
                            >Update Passsword </button>
                        </div>
                    </form>
                </div >
            }

        </div >
    )
}

