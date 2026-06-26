const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema({

    studentName:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true
    },

    facultyName:{
        type:String,
        required:true
    },

    subject:{
        type:String,
        required:true
    },

    rating:{
        type:Number,
        required:true
    },

    message:{
        type:String
    }

},
{
    timestamps:true
});

module.exports = mongoose.model("Feedback", feedbackSchema);