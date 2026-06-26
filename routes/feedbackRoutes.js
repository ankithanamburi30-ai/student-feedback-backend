const express = require("express");
const router = express.Router();

const Feedback = require("../models/Feedback");


// Add feedback
router.post("/add", async(req,res)=>{

    try{

        const feedback = await Feedback.create(req.body);

        res.json({
            message:"Feedback submitted",
            feedback
        });

    }
    catch(error){

        res.status(500).json({
            error:error.message
        });

    }

});


// Get feedback

router.get("/", async(req,res)=>{

    const feedback = await Feedback.find();

    res.json(feedback);

});


module.exports = router;