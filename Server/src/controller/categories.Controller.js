//the second fil, afte the model.
// (logic), everything, handler,errors handelrs. req, res
//link between the routers and the models.

// server function start with => crud
// pascalCase => server in js
// CamelCase => frontend
import Category from "../model/categories.Model.js"
// create
export const createCategory = async (req, res) => {
    try {
        // read data
        const { name, description } = req.body
        // validation
        if (!name) {
            return res.status(400).json({ message: "Please Add A name for category" })
        }
        if (name.length < 3 || name.length > 20) {
            return res.status(400).json({ message: "name must be between 3 and 20 letters" })
        }
        const isExist = await Category.findOne({ name })
        if (isExist) {
            return res.status(409).json({ message: "name is already exist, create new one!" })
        }
        const category = await Category.create({ name, description })
        if (!category) {
            return res.status(400).json({ message: "someting went wrong, try again later" })
        }
        return res.status(201).json({ message: "category craete successfully", category })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
}

// read => getAllCategories
export const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.find(); // get all data from the model - find all
        // categories length.
        // categories => [], {} => array when its many. obj when its one.
        if (categories.length === 0) {
            // not error, they are just empty
            return res
                .status(200)
                .json({
                    message: "there is no categories in our store yet. ",
                    categories: [],
                });
        }
        // seccess in both cases => send res with message and data.
        return res.status(200).json({ message: "categories fetch", categories });
    } catch (error) {
        // internal server error => unhandleded error
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
};

// read => getCategoryById
export const getCategoryById = async (req, res) => {
    try {
        // send data=id. 
        // read data
        // when the function is BY-ID, read id from params
        const { id } = req.params // xd98wsxu897dw823d  
        if (!id) {
            return res.status(400).json({ message: "no item selected!" })
        }
        const category = await Category.findById(id)
        if (!category) {
            return res.status(404).json({ message: "item not found" })
        }
        return res.status(200).json({ message: "found", category })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
}

// read - get categiry by name
export const getCategoryByName = async (req, res) => {
    try {
        const { name } = req.body; //input
        if (!name) {
            return res.status(400).json({ message: "pleaes enter a name" })
        }
        const category = await Category.findOne({ name })
        if (!category) {
            return res.status(404).json({ message: "item with this name is not found" })
        }
        return res.status(200).json({ message: "found", category })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
}

// update
export const updateCategory = async (req, res) => {
    try {
        const { name, description } = req.body; // input => new data
        const { id } = req.params // which item to update
        //delete and update should have id from params
        if (!id) {
            return res.status(400).json({ message: "item not seleteced!" })
        }
        //in case the name is already exist! doublication is not allowed!
        const isExist = await Category.findOne({ name, _id: { $ne: id } }) // women 
        // ne => not equal
        if (isExist) { //is exist => true, means found
            return res.status(409).json({ message: "this category name is already exist!" })
        }
        const category = await Category.findByIdAndUpdate(
            id,
            { name, description },
            {
                new: true,
                runValidators: true,
                timestamps: true //update the time 
            }
        )
        if (!category) {
            return res.status(404).json({ message: "something went wrong while updating! item not found" })
        }
        return res.status(200).json({ message: "updated successfully", category })

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
}

// delete
export const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params // xd98wsxu897dw823d  
        if (!id) {
            return res.status(400).json({ message: "no item selected!" })
        }
        const category = await Category.findByIdAndDelete(id)
        if (!category) {
            return res.status(404).json({ message: "item not found" })
        }
        return res.status(200).json({ message: "deleted" })
        // no need to retrive data when deleted
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
}
