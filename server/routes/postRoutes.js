const express = require("express");

const router = express.Router();

router.get("/",(req,res)=>{
    res.send("We are working in post routes.");
})

module.exports = router;