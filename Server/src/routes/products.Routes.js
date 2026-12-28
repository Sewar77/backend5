// the routes
//define routes
//link routes with controller
import express from "express";
import { createProduct, deleteProduct, getAllProducts, getProductById, updateProduct } from "../controller/products.Controller.js";

const router = express.Router();

router.post("/products", createProduct);
router.get("/products", getAllProducts);
router.get('/products/:id', getProductById)

// // /category/xd98wsxu897dw823d
// // params - url (endpoints)
// router.post('/category/name', getCategoryByName)
// // /category/name
router.put("/products/:id", updateProduct)
router.delete("/products/:id", deleteProduct)
export default router;
