const express = require('express'); const router = express.Router(); const Donation = require('../models/Donation'); const auth = require('../middleware/auth');
router.get('/', auth, async (req,res)=> res.json(await Donation.find().sort({date:-1})));
router.post('/', auth, async (req,res)=> res.json(await Donation.create(req.body)));
module.exports = router;