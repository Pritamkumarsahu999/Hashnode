require("dotenv").config();

const express = require("express");
const app = express();

const PORT = process.env.PORT; 

app.use(express.json());

app.get("/",(req,res)=>{
    res.send("We are entering our project.");
})

app.get("/login",(req,res)=>{
    res.send("Your are login in.")
})

app.post("/login/submit",(req,res)=>{
    console.log(req.body);
    res.send("Your form submitted.");
})

app.listen(PORT,()=>{
    console.log(`Our server is running through port ${PORT}`);
})
