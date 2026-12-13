import axios from "axios";
import { useEffect } from "react";

function useGetCurrentUser() {

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const result = await axios.get("http://localhost:8000/api/user/current", { withCredentials: true });
                return result.data;
            } catch (error) {
                console.log(error);
            }
        }
        fetchUser();
    }, [])

}

export default useGetCurrentUser;