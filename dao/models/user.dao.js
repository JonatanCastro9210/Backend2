import mongoose from "mongoose";

const userSchema = new mongoose.Schema ({
    first_name: String,
    email: String,
    role: String
});

const UserModel = mongoose.model("users", userSchema);

export default UserModel;