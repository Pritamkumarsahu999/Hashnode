const express = require("express");       //importing express

const router = express.Router();

router.get("/",(req,res)=>{
    res.send("We are using a route");
})

//export router
module.exports = router;

