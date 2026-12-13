import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from '../utils/firebase'

export const Signin = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [err, setError] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const user = await axios.post("http://localhost:8000/api/auth/signin",
                { email, password },
                { withCredentials: true }
            );
            if (user) {
                navigate("/");
            }
        } catch (error) {
            console.log(error);
            setError(
                error.response?.data?.message ||
                error.message ||
                "Something went wrong!"
            );
        }
    }
    const handleGoogleAuth = async (e) => {
        e.preventDefault();
        try {
            const result = await signInWithPopup(auth, googleProvider);

            const user = await axios.post("http://localhost:8000/api/auth/google-auth",
                {
                    fullname: result.user.displayName,
                    email: result.user.email,
                    role: "user"
                },
                { withCredentials: true }
            );

            navigate("/");

        } catch (error) {
            console.log(`Google Auth error: ${error}`);
            setError(
                error.response?.data?.message ||
                error.message ||
                "Something went wrong!"
            );
        }
    }
    return (
        <div className="w-screen h-screen flex justify-center items-center px-6 md:px-12 bg-background text-foreground">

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

                    <div className="py-1 md:py-2 flex flex-col ">
                        <label htmlFor="password" className="text-sm md:text-base mb-1 font-semibold text-foreground">Password</label>
                        <input type="text" placeholder="Enter Password" className="w-full border-2 border-border-strong text-foreground rounded-sm px-2 py-1 md:py-2 outline-none focus:border-primary focus:bg-surface"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <div className="py-1 md:py-2 flex flex-col ">
                        <a href="/forgot-password" className="text-sm md:text-base mb-1 text-right font-semibold text-primary">Forgot Password</a>
                    </div>

                    {err && <p className="text-center text-red-500 py-2">{err}</p>}

                    <div className="py-3 flex justify-center">
                        <button type="submit" className="text-sm md:text-base w-full bg-primary hover:bg-primary-hover text-primary-foreground rounded-sm p-2 font-semibold"
                            onClick={handleSubmit}
                        >Sign In</button>
                    </div>

                    <div className="py-3 flex justify-center">
                        <button type="submit" className="flex items-center justify-center gap-2 text-sm md:text-base w-full bg-primary hover:bg-primary-hover text-primary-foreground rounded-sm p-2 font-semibold"
                            onClick={handleGoogleAuth}
                        >
                            <FcGoogle size={20} />
                            Sign up with Google</button>
                    </div>
                </form>
            </div >

        </div >
    );
};