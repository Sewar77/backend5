// name, email, password, role, id, times.

import mongoose from "mongoose";
const userSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        hashed_password: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            enum: ["admin", "user", "trader"],
            default: "user",
        },
    },
    {
        timestamps: true,
    },
);

const User = mongoose.model("User", userSchema);
export default User;
