import mongoose from "mongoose";

const UserSchema = mongoose.Schema({
    fullname: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    mobile: {
        type: String,
        required: true,
    },
    password: {
        type: String
    },
    role: {
        type: String,
        enum: ["admin", "user", "restaurant", "rider"],
        required: true
    }

}, { timestamps: true });

const User = mongoose.model("User", UserSchema);

export default User;