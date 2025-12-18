var LeadModel = require("./leads.model")
function getAllLeads (req, res){
    LeadModel.find({}).then((data)=>{
        res.send(data)
    })
}
function addLead (req, res){
    var newLead = new LeadModel(req.body)
    console.log(newLead)
    newLead.save()
    .then(()=>{
         res.send("ipoindhi  raa babu")
    })
}
function updateByPhnNumber (req, res){
    LeadModel.findOneAndUpdate(
        {PhnNumber:req.params.PhnNumber},
        {$set:{...req.body}})
        .then((data)=>{
            console.log(data)
            res.send(data)
        })

}
function updateFeedBack (req, res){
    var feedback = {text:req.body.text, timeStamp:Date.now()}    
    LeadModel.findOneAndUpdate(
            {PhnNumber:req.params.PhnNumber},
            {$push:{feedback:{...feedback}}}
        ).then((data)=>{
            console.log(data)
        })
        res.send("lets see what happend")
}
function deleteLead (req, res){
    LeadModel.findOneAndDelete({PhnNumber:req.params.PhnNumber}).then(
        (data)=>{
            console.log(data)
            res.send(data)
        }
    )
}
module.exports ={getAllLeads, addLead, updateByPhnNumber, updateFeedBack, deleteLead}