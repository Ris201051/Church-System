const express = require('express'); const router = express.Router(); const Event = require('../models/Event'); const auth = require('../middleware/auth');
router.get('/', async (req,res)=> res.json(await Event.find().sort({date:1})));
router.post('/', auth, async (req,res)=> res.json(await Event.create(req.body)));
router.put('/:id', auth, async (req,res)=> res.json(await Event.findByIdAndUpdate(req.params.id, req.body, {new:true})));
router.delete('/:id', auth, async (req,res)=> { await Event.findByIdAndDelete(req.params.id); res.json({ok:true}); });
module.exports = router;