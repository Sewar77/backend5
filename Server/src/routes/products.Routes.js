// the routes
//define routes
//link routes with controller
import express from "express";
import { createProduct, getAllProducts } from "../controller/products.Controller.js";

const router = express.Router();

router.post("/products", createProduct);
router.get("/products", getAllProducts);
// router.get('/category/:id', getCategoryById)
// // /category/xd98wsxu897dw823d
// // params - url (endpoints)
// router.post('/category/name', getCategoryByName)
// // /category/name
// router.put("/category/:id", updateCategory)
// router.delete("/category/:id", deleteCategory)
export default router;
