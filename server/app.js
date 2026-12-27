require("dotenv").config();         //make connection with .env and importing the .env file


const tagsRouter = require("./routes/tagsRoutes");
const userRouter = require("./routes/userRoutes");
const postRouter = require("./routes/postRoutes");
const express = require("express");  //importing express
const app = express();               //making the app 

const PORT = process.env.PORT;        //importing the port 3000 which is hidden by gitignore

app.use("/api/users",userRouter);
app.use("/api/tags",tagsRouter);
app.use("/api/post",postRouter);
app.use(express.json());              //here we parse the data 
const connectDB = require("./config/db");
const mongoose = require("mongoose");

app.get("/",(req,res)=>{              //passing the https the route
    res.send("We are entering our project.");   //after entering the request we got 
})

app.get("/login",(req,res)=>{             //passing the https login route 
    res.send("Your are login in.")        //we are getting a response
}) 

app.post("/login/submit",(req,res)=>{          //passing the https req.body contents 
     console.log(req.body);                    //getting the content form req.body form the login inputs
    res.send("Your form submitted.");
})


//start server after database start
const startServer = async()=>{
    try{
        await connectDB();
        
        app.listen(PORT,()=>{
            console.log(`Your server started in port ${PORT}`);
        })
    }
    catch(err){
        console.log("Server start failed ", err.message);
        process.exit(1);
    }
}

startServer();