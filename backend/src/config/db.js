import mongoose from "mongoose"

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("connectDB successfully")
    } catch (error) {
        console.error("error connection to db", error);
        process.exit(1) // exit with failure
    }
}