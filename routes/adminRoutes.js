const express = require("express");
const router = express.Router();

const Feedback = require("../models/Feedback");


router.get("/", async(req,res)=>{

    try{

        const feedbacks = await Feedback.find();

        res.render("admin", {
            feedbacks
        });

    }
    catch(error){

        res.send(error.message);

    }

});


module.exports = router;