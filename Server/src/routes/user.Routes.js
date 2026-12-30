// the routes
//define routes
//link routes with controller
import express from "express";
import {
  deleteUser,
  getAllUsers,
  getUserById,
  updateUserRole,
} from "../controller/user.Controller.js";
const router = express.Router();

router.get("/users", getAllUsers);
router.get("/users/:id", getUserById);

// // /category/xd98wsxu897dw823d
// // params - url (endpoints)
// router.post('/category/name', getCategoryByName)
// // /category/name
router.put("/user/role/:id", updateUserRole);
router.delete("/user/:id", deleteUser);
export default router;
