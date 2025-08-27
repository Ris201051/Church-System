const mongoose = require('mongoose');
const schema = new mongoose.Schema({ donorName:String, amount:Number, date:Date, notes:String }, {timestamps:true});
module.exports = mongoose.model('Donation', schema);