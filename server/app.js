const express = require("express");
const app = express();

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

app.listen(3000,()=>{
    console.log(`Our server is running through port 3000`);
})
