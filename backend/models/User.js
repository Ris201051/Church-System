const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const schema = new mongoose.Schema({
  name:String, email:{type:String, unique:true}, passwordHash:String, role:{type:String, default:'admin'}
},{timestamps:true});
schema.methods.comparePassword = function(p){ return bcrypt.compare(p, this.passwordHash); }
module.exports = mongoose.model('User', schema);