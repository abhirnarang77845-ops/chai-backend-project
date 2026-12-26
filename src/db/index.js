import mongoose from "mongoose";
import { db_name } from "../constant.js";

const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(
            `${process.env.mongo_uri}/${db_name}`
        );

        console.log(
            `\n MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`
        );

    } catch (error) {
        console.log("MONGODB connection error:", error);
        process.exit(1);
    }
};

export default connectDB;