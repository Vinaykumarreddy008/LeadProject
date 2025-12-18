var mongoose = require("mongoose")
var leadSchema = mongoose.Schema({
    fullName:String,
    PhnNumber:Number,
    email:String,
    course:String,
    programme:String,
    modeOfTraining:String,
    feedback:Array,
    enquiryTimeStamp: Date  
})

var LeadModel = new mongoose.model("lead", leadSchema)

module.exports = LeadModel