import express from "express";
import {
    deleteUser,
    getAllUsers,
    getUserByEmail,
    getUserById,
    updateUserInfo,
    updateUserRole,
} from "../controller/users.Controller.js";
import { protect } from "../middleware/protect.Middleware.js";
import { adminOnly } from "../middleware/adminOnly.Middleware.js";

const router = express.Router();

router.get("/users", protect, adminOnly, getAllUsers);
router.get("/user/:id", protect, adminOnly, getUserById);
router.post("/user-email", protect, adminOnly, getUserByEmail);
router.put("/user/info/:id", protect, updateUserInfo);
router.put("/user/:id", protect, adminOnly, updateUserRole);
router.delete("/user/:id", protect, deleteUser);

export default router;
