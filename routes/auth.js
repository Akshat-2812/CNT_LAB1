const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

router.post('/register', async (req, res) => {
  try {
    const {name,email,password} = req.body;
    if(!name || !email || !password) return res.status(400).json({error:'Missing fields'});
    const exists = await User.findOne({email});
    if(exists) return res.status(400).json({error:'Email already registered'});
    const passwordHash = await bcrypt.hash(password, 10);
    const user = new User({name,email,passwordHash});
    await user.save();
    res.json({message:'Registered'});
  } catch(err){ res.status(500).json({error:err.message}) }
});

router.post('/login', async (req,res)=>{
  try{
    const {email,password} = req.body;
    if(!email||!password) return res.status(400).json({error:'Missing fields'});
    const user = await User.findOne({email});
    if(!user) return res.status(400).json({error:'Invalid credentials'});
    const ok = await bcrypt.compare(password, user.passwordHash);
    if(!ok) return res.status(400).json({error:'Invalid credentials'});
    const token = jwt.sign({id:user._id, email:user.email}, process.env.JWT_SECRET || 'devsecret', {expiresIn:'7d'});
    res.json({token, user:{name:user.name,email:user.email}});
  }catch(err){ res.status(500).json({error:err.message})}
});

module.exports = router;
