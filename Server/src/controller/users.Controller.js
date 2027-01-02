// create, read, update, delete

import User from "../model/users.Model.js";

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-hashed_password')
        if (users.length === 0) {
            return res.status(200).json({ message: "no users yet", users: [] });
        }
        return res.status(200).json({ message: "users get", users });
    } catch (error) {
        return res.status(500).json({ message: "internal server error" });
    }
};

export const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: "no id provided" });
        }
        const user = await User.findById(id).select('-hashed_password')
        if (!user) {
            return res.status(404).json({ message: "user not found" });
        }
        return res.status(200).json({ message: "user found", user });
    } catch (error) {
        return res.status(500).json({ message: "internal server error" });
    }
};

export const getUserByEmail = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({ message: "please provide an email!" });
        }
        const user = await User.findOne({ email }).select('-hashed_password')
        if (!user) {
            return res.status(404).json({ message: "user not found" });
        }
        return res.status(200).json({ message: "user found", user });
    } catch (error) {
        return res.status(500).json({ message: "internal server error" });
    }
};

// delete
export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: "no id provided" });
        }
        const user = await User.findByIdAndDelete(id)
        if (!user) {
            return res.status(404).json({ message: "user not found" });
        }
        return res.status(200).json({ message: "user deleted" });
    } catch (error) {
        return res.status(500).json({ message: "internal server error" });
    }
};

export const updateUserRole = async (req, res) => {
    try {
        const { id } = req.params;
        const { newRole } = req.body;
        if (!id) {
            return res.status(400).json({ message: "no id provided" });
        }
        if (!newRole) {
            return res.status(400).json({ message: "please choose role" });
        }
        const user = await User.findByIdAndUpdate(
            id,
            { role: newRole },
            {
                new: true,
                runValidators: true,
                timestamps: true, //update the time
            },
        );
        if (!user) {
            return res.status(404).json({ message: "user not found" });
        }
        return res.status(200).json({ message: "user updated", user });
    } catch (error) {
        return res.status(500).json({ message: "internal server error" });
    }
};


export const updateUserInfo = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email } = req.body;
        if (!id) {
            return res.status(400).json({ message: "no id provided" });
        }
        const isExist = await User.findById(id)
        const user = await User.findByIdAndUpdate(
            id,
            {
                name: name || isExist.name,
                email: email || isExist.email

            },
            {
                new: true,
                runValidators: true,
                timestamps: true, //update the time
            },
        );
        if (!user) {
            return res.status(404).json({ message: "user not found" });
        }
        return res.status(200).json({ message: "user updated", user });
    } catch (error) {
        return res.status(500).json({ message: "internal server error" });
    }
};



