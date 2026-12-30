// get all users
import User from "../model/user.Model.js"
export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find()
        if (users.length === 0) {
            return res.status(200).json({ message: "no users yet", users: [] })
        }
        return res.status(200).json({ message: "users get", users })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
}

export const getUserById = async (req, res) => {
    try {
        const { id } = req.params
        if (!id) {
            return res.status(400).json({ message: "no id provided" })
        }
        const user = await User.findById(id)
        if (!user) {
            return res.status(404).json({ message: "not found!" })
        }
        return res.status(200).json({ message: "found", user })

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
}

export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params
        if (!id) {
            return res.status(400).json({ message: "no id provided" })
        }
        const user = await User.findByIdAndDelete(id)
        if (!user) {
            return res.status(404).json({ message: "not deleted!" })
        }
        return res.status(200).json({ message: "deleted" })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
}

export const updateUserRole = async (req, res) => {
    try {
        const id = req.params.id
        let { newRole } = req.body
        if (!id) {
            return res.status(400).json({ message: "no id provided" })
        }
        if (!newRole) {
            newRole = "user"
        }
        const user = await User.findByIdAndUpdate(
            id,
            {
                role: newRole
            },
            {
                new: true,
                runValidators: true,
                timestamps: true //update the time 
            }
        )
        if (!user) {
            return res.status(400).json({ message: "could not be updated" })
        }
        return res.status(200).json({ message: "pdated successfully" })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
}






