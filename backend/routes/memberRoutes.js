const express = require('express'); const router = express.Router(); const Member = require('../models/Member'); const auth = require('../middleware/auth');
router.get('/', async (req,res)=> res.json(await Member.find().sort({name:1})));
router.post('/', auth, async (req,res)=> res.json(await Member.create(req.body)));
router.put('/:id', auth, async (req,res)=> res.json(await Member.findByIdAndUpdate(req.params.id, req.body, {new:true})));
router.delete('/:id', auth, async (req,res)=> { await Member.findByIdAndDelete(req.params.id); res.json({ok:true}); });
module.exports = router;