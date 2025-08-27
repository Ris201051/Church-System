const express = require('express'); const router = express.Router();
const User = require('../models/User'); const bcrypt = require('bcryptjs'); const jwt = require('jsonwebtoken');
const secret = process.env.JWT_SECRET||'devsecret';

router.post('/register', async (req,res)=>{ try{ const {name,email,password,role} = req.body; const hash = await bcrypt.hash(password,10); const u = await User.create({name,email,passwordHash:hash,role}); res.json({id:u._id,email:u.email}); }catch(e){ res.status(400).json({error:e.message}); }});
router.post('/login', async (req,res)=>{ try{ const {email,password} = req.body; const u = await User.findOne({email}); if(!u) return res.status(401).json({error:'Invalid'}); const ok = await u.comparePassword(password); if(!ok) return res.status(401).json({error:'Invalid'}); const token = jwt.sign({id:u._id,role:u.role,name:u.name}, secret,{expiresIn:'8h'}); res.json({token,user:{id:u._id,name:u.name,email:u.email,role:u.role}}); }catch(e){ res.status(500).json({error:e.message}); }});

module.exports = router;