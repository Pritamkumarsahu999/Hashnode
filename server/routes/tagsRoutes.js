const express = require("express");

const router = express.Router();

router.get("/api/tags",(req,res)=>{
    res.send("We are working on tag routes.");
})

module.exports = router;