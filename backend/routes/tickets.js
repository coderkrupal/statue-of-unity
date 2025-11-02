const express = require('express')
const router = express.Router()
const Ticket = require('../models/Ticket')

// Create ticket booking
router.post('/', async (req,res)=>{
  try{
    const {name,email,date,tickets} = req.body
    const doc = await Ticket.create({name,email,date,tickets})
    res.json(doc)
  }catch(err){
    res.status(500).json({message:err.message})
  }
})

module.exports = router
