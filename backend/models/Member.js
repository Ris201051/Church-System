const mongoose = require('mongoose');
const schema = new mongoose.Schema({ name:String, role:String, email:String, phone:String, isLeader:Boolean }, {timestamps:true});
module.exports = mongoose.model('Member', schema);