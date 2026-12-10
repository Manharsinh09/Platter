import mongoos from "mongoose";

const conectDB = async () => {
    try {
        await mongoos.connect(process.env.MONGODB_URL);
        console.log("database conected");
    }
    catch (error) {
        console.log(`databse conection error ${error}`);
    }
}

export default conectDB;
