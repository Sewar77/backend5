// the routes
//define routes
//link routes with controller
import express from "express";
import { createProduct, deleteProduct, getAllProducts, getProductById, updateProduct } from "../controller/products.Controller.js";
import { protect } from "../middleware/protect.Middleware.js";
import { adminOnly } from "../middleware/adminOnly.Middleware.js";

const router = express.Router();

router.post("/products", protect, adminOnly, createProduct);
router.get("/products", getAllProducts);
router.get('/products/:id', getProductById)

// // /category/xd98wsxu897dw823d
// // params - url (endpoints)
// router.post('/category/name', getCategoryByName)
// // /category/name
router.put("/products/:id", protect, adminOnly, updateProduct)
router.delete("/products/:id", protect, adminOnly, deleteProduct)
export default router;
