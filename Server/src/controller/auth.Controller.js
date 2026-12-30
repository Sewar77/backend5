import User from "../model/user.Model.js";
import bcrypt from "bcrypt"
export const createUser = async (req, res) => {
    try {
        // read data,
        const { name, email, password, confirmPassword } = req.body;
        // validation
        if (!name || !email || !password || !confirmPassword) {
            return res.status(400).json({ message: "all fields are required!" });
        }
        if (name.length < 4) {
            return res.status(400).json({ message: "please fill your full name" });
        }
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: "invalid email" });
        }
        const isExist = await User.findOne({ email });
        if (isExist) {
            return res.status(400).json({ message: "email is already exist!" });
        }
        const passwordRegex =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if (!passwordRegex.test(password)) {
            return res.status(400).json(`
                password must contains uppercase letters 
                and lower case letters, symbols and numbers
                min length is 8
                `);
        }
        if (password !== confirmPassword) {
            return res.status(400).json("passwords dont match!");
        }
        const hashed_password = await bcrypt.hash(password, 10)
        // create
        const user = await User.create({
            name, email, hashed_password, role: "user"
        })
        if (!user) {
            return res.status(400).json({ message: "something went wrong, no account created" })
        }
        return res.status(201).json({ message: "user created successfully", user })
        // message done
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
};
