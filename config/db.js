import mongoose from "mongoose";

export const connectDB = async () => {
    try {

        await mongoose.connect(process.env.MONGO_URL, {
            dbName: "MERN-E-Commerce"
        })

        console.log(`Database connection successfully...😍`);



    } catch (error) {
        console.log(`Database is not  connection successfully...😢,${error}`);

    }
}
