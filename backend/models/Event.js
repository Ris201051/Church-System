const mongoose = require('mongoose');
const schema = new mongoose.Schema({ title:String, location:String, date:Date, notes:String }, {timestamps:true});
module.exports = mongoose.model('Event', schema);