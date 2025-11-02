const express = require('express')
const router = express.Router()
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')

router.post('/register', async (req,res)=>{
  try{
    const {name,email,password} = req.body
    if(!email || !password) return res.status(400).json({message:'Email & password required'})
    const exists = await User.findOne({email})
    if(exists) return res.status(400).json({message:'User already exists'})
    const salt = bcrypt.genSaltSync(10)
    const passwordHash = bcrypt.hashSync(password, salt)
    const user = await User.create({name,email,passwordHash})
    res.json({message:'ok', id:user._id})
  }catch(err){
    res.status(500).json({message:err.message})
  }
})

router.post('/login', async (req,res)=>{
  try{
    const {email,password} = req.body
    const user = await User.findOne({email})
    if(!user) return res.status(400).json({message:'Invalid credentials'})
    const valid = bcrypt.compareSync(password, user.passwordHash)
    if(!valid) return res.status(400).json({message:'Invalid credentials'})
    const token = jwt.sign({id:user._id,email:user.email}, process.env.JWT_SECRET || 'secret', {expiresIn:'7d'})
    res.json({token})
  }catch(err){
    res.status(500).json({message:err.message})
  }
})

module.exports = router
