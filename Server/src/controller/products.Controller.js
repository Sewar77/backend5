import Categories from "../model/categories.Model.js";
import Products from "../model/products.Model.js";

// create
export const createProduct = async (req, res) => {
    try {
        // read data
        const { name, description, price, quantity, cat } = req.body;
        const category = await Categories.findById(cat)

        // validation
        if (!name || !cat) {
            return res
                .status(400)
                .json({ message: "please add name and choose category" });
        }
        if (name.length < 3) {
            return res
                .status(400)
                .json({ message: "name must ne more than 3 letters" });
        }
        if (price <= 0 || quantity < 0) {
            return res
                .status(400)
                .json({ message: "price and quantity must be valid positive number" });
        }

        const product = await Products.create({
            name,
            description,
            price,
            quantity,
            cat,
        });
        if (!product) {
            return res.status(400).json({ message: "something went wrong!" })
        }
        return res.status(201).json({ message: "product created successfully", product })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
};

export const getAllProducts = async (req, res) => {
    try {
        const products = await Products.find()
        if (products.length === 0) {
            return res.status(200).json({ message: "no products yet", products: [] })
        }
        return res.status(200).json({ message: "gets", products })

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
}
