import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

function useGetCurrentUser() {
    const baseUrl = import.meta.env.VITE_SERVER_URL;
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const result = await axios.get(`${baseUrl}/api/user/current`, { withCredentials: true });
                dispatch(setUserData(result.data));
                return result.data;

            } catch (error) {
                console.log(error);
            }
        }
        fetchUser();
    }, [])

}

export default useGetCurrentUser;