import mongoose from "mongoose";
const usersSchema = mongoose.Schema(
    {
        // name, email, password, id, time, role, phone, 
        name: {
            type: String,
            required: true,
            minLength: 4,
        },
        email: {
            type: String,
            required: true,
        },
        hashed_password: {
            type: String,
            required: true,
            minLength: 8,
        },
        role: {
            type: String,
            enum: ['admin', 'user', 'trader'],
            default: "user"
        }
    },
    {
        timestamps: true,
    },
);

const User = mongoose.model("User", usersSchema)
export default User