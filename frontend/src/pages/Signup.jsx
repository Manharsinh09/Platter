import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { auth, googleProvider } from '../utils/firebase'
import { signInWithPopup } from "firebase/auth";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

export const Signup = () => {
    const [role, setRole] = useState("User");
    const [fullname, setName] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [password, setPassword] = useState("");
    const [err, setError] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const baseUrl = import.meta.env.VITE_SERVER_URL;

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const user = await axios.post(`${baseUrl}/api/auth/signup`,
                {
                    fullname,
                    email,
                    mobile,
                    password,
                    role
                },
                { withCredentials: true }
            );
            dispatch(setUserData(user.data));
            navigate("/");
        } catch (error) {
            console.log(error);
            setError(error.response.data.message);
        }
    }

    const handleGoogleAuth = async (e) => {
        e.preventDefault();
        try {
            const result = await signInWithPopup(auth, googleProvider);
            console.log(result.user);
            const user = await axios.post(`${baseUrl}/api/auth/google-auth`,
                {
                    fullname: result.user.displayName,
                    email: result.user.email,
                    role
                },
                { withCredentials: true }
            );
            dispatch(setUserData(user.data));
            navigate("/");


        } catch (error) {
            console.log(`Google Auth error: ${error}`);
        }
    }
    return (
        <div className="w-screen h-screen flex justify-center items-center px-6 md:px-12 bg-background text-foreground">

            <div className="w-full sm:w-2/4 lg:w-1/3 py-6 flex flex-col bg-surface border border-border rounded-xl shadow-card">
                <h1 className="pb-2 text-xl md:text-2xl lg:text-3xl text-center font-bold  text-primary">Welcome to Platter</h1>

                <form className="px-6 lg:px-10 felx flex-col justify-center item-center ">
                    <div className="py-1 flex flex-col ">
                        <label htmlFor="name" className="text-sm md:text-base mb-1 font-semibold text-foreground">Full Name</label>
                        <input type="text" required placeholder="Enter Full Name" className="w-full  border-2 border-border-strong text-foreground rounded-sm px-2 py-1 md:py-2 outline-none focus:border-primary focus:bg-surface"
                            value={fullname}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div className="py-1 flex flex-col ">
                        <label htmlFor="email" className="text-sm md:text-base mb-1 font-semibold text-foreground">Email</label>
                        <input type="text" required placeholder="Enter Email" className="w-full border-2 border-border-strong text-foreground rounded-sm px-2 py-1 md:py-2 outline-none focus:border-primary focus:bg-surface"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="py-1 flex flex-col ">
                        <label htmlFor="mobile" className="text-sm md:text-base mb-1 font-semibold text-foreground">Mobile No</label>
                        <input type="text" required placeholder="Enter Mobile No" className="w-full border-2 border-border-strong text-foreground rounded-sm px-2 py-1 md:py-2 outline-none focus:border-primary focus:bg-surface"
                            value={mobile}
                            onChange={(e) => setMobile(e.target.value)}
                        />
                    </div>

                    <div className="py-1 flex flex-col ">
                        <label htmlFor="password" className="text-sm md:text-base mb-1 font-semibold text-foreground">Password</label>
                        <input type="password" required placeholder="Enter Password" className="w-full border-2 border-border-strong text-foreground rounded-sm px-2 py-1 md:py-2 outline-none focus:border-primary focus:bg-surface"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <div className="py-2 w-full flex gap-2 md:gap-4">
                        {
                            ["User", "Restaurant", "Rider"].map((r) => (
                                <button
                                    key={r}
                                    className={`text-sm md:text-base mb-1 w-full border-1 border-primary px-2 py-1 md:py-2 rounded-sm 
                                        ${role == r ? "bg-primary text-primary-foreground" : "text-primary"}
                                        `}
                                    onClick={(e) => { e.preventDefault(); setRole(r) }}
                                >
                                    {r}
                                </button>
                            ))
                        }
                    </div>

                    <div className="py-3 flex justify-center">
                        <button type="submit" className="text-sm md:text-base w-full bg-primary hover:bg-primary-hover text-primary-foreground rounded-sm p-2 font-semibold"
                            onClick={handleSubmit}
                        >Sign Up</button>
                    </div>

                    {err && <p className="text-center text-red-500 py-2">{err}</p>}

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
