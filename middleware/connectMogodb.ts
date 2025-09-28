import mongoose from "mongoose";


export const connectMongodb = async(MONGODB_URL:string)=>{
    if(!MONGODB_URL){
        throw new Error('MongoDB connection string is not defined')
    }

    try {
        mongoose.connect(MONGODB_URL)
        .then(()=>{
            console.log('Connected to MongoDB')
        })
        .catch((error)=>{
            console.error('Error connecting to MongoDB',error)
            process.exit(1)
        })
    } catch (error) {
        console.error('Error connecting to MongoDB',error)
        process.exit(1)
    }
}