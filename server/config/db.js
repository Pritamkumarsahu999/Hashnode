//create asynchrous function to connect to mongodb
const mongoose = require("mongoose");

const connectDB =  async()=>{
    try{
        //connect to mongodb using the connection url from .env
        await mongoose.connect(process.env.MONGO_URI);

        console.log("Mongodb connected successfully.");
    }
    catch(err){
        
        //if connection fails display this
        console.log("Failed to stablish connection with mongodb",err.message);

        //stopping the app if connection fails
        process.exit(1);
    }
};

//export function to connect with app.js
module.exports = connectDB;