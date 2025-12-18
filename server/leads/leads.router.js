var express = require("express")
var router = express.Router()
var LeadModel = require("./leads.model")
const { getAllLeads, addLead, updateByPhnNumber, updateFeedBack, deleteLead } = require("./leads.controller")

router.get("/getAllLeads", getAllLeads)
router.post("/addNewLead", addLead)
router.put("/updateLead/:PhnNumber", updateByPhnNumber)
router.put("/updateLeadFeedback/:PhnNumber", updateFeedBack)

router.delete("/deleteLead/:PhnNumber", deleteLead)

module.exports = router