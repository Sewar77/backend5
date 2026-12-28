// configure connect between server and db 

// mongoose import
import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log('MONGO IS CONNECTED');
    } catch (error) {
        console.log(error);
        console.log('mongo is NOT connected ');
    }
}
