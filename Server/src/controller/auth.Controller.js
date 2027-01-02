// register, login, logout

import User from "../model/users.Model.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
export const createUser = async (req, res) => {
    try {
        const { name, email, password, confirmPassword } = req.body
        if (!name || !email || !password || !confirmPassword) {
            return res.status(400).json({ message: "all fields are requiered!" })
        }
        if (name.length < 6) {
            return res.status(400).json({ message: "the name should be at least two names, fisrt and second names" })
        }
        // A safe, widely accepted email regex pattern
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: "Email should be a valid email address" });
        }
        // email not exist
        const isExist = await User.findOne({ email })
        if (isExist) {
            return res.status(409).json({ message: "email already exist" })
        }
        if (password !== confirmPassword) {
            return res.status(400).json({ message: "password not match!" })
        }
        const validPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
        if (!validPassword.test(password)) {
            return res.status(400).json({ message: "password must include small letters , capital letters, numers and symbols, and min length is 8" })
        }
        const hashed_password = await bcrypt.hash(password, 10)
        const user = await User.create({ name, email, hashed_password })
        if (!user) {
            return res.status(400).json({ message: "could not register" })
        }
        return res.status(201).json({ message: "register successfully", user })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
}


export const login = async (req, res) => {
    try {
        // enter my info 
        const { email, password } = req.body //sewar77@
        // check data
        if (!email || !password) {
            return res.status(400).json({ message: "plesae enter email and password" })
        }
        // check email id exist
        const isExist = await User.findOne({ email })
        // not exist = error
        if (!isExist) {
            return res.status(404).json({ message: "email not found. register" })
        }
        // check password correct or not. 
        const isMatch = await bcrypt.compare(password, isExist.hashed_password)
        if (!isMatch) {
            return res.status(400).json({ message: "oassword or email are not corerct!" })
        }
        // not correct error
        // geerate tokens
        const user = {
            name: isExist.name,
            email: isExist.email,
            role: isExist.role,
            id: isExist._id
        }
        const tokens = await jwt.sign(
            user,
            process.env.JWT_SECRET,
            {
                expiresIn: "1d" // no age = valid forever
                // it should be 15m, but for test, its 1 day
            }
        )
        // successfull
        return res.status(200).json({ message: "login successfully", user, tokens })
    } catch (error) {
        console.log("error", error);
        return res.status(500).json({ message: "internal server error" });
    }
}
