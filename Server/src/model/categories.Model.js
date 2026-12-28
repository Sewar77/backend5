// schema
// categories schema => name (string, not null, unique, min 3, max 20, ) ,
// description (optional, string),( created at,timestamps updated at, id => default ) 

import mongoose from "mongoose";
const categoriesSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            unique: true,
            minLength: 3,
            maxLength: 20
        },
        description: {
            type: String
        }
    },
    {
        timestamps: true
    }
)
const Categories = mongoose.model("Categories", categoriesSchema)
export default Categories
