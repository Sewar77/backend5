// schema
// products schema => name (string, not null, min 3, ) ,
// description (optional, string),( created at,timestamps updated at, id => default ) 
// price(numbers, min 1, not null, default 1), quantity (number, min 0, not null, default 0), 
// img (string)
// categoryID = id, ref category, nol null, 

import mongoose from "mongoose";
const productsSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            minLength: 3,
        },
        description: {
            type: String
        },
        price: {
            type: Number,
            min: 1,
            default: 1
        },
        quantity: {
            type: Number,
            min: 0,
            default: 0
        },
        cat: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Categories",
            required: true
        }
    },
    {
        timestamps: true
    }
)
const Products = new mongoose.model("Products", productsSchema)
export default Products