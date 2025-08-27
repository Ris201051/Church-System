require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Member = require('./models/Member');
const Event = require('./models/Event');
const Donation = require('./models/Donation');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/churchdb';
async function run(){
  await mongoose.connect(MONGO_URI);
  await User.deleteMany({}); await Member.deleteMany({}); await Event.deleteMany({}); await Donation.deleteMany({});
  const adminHash = await bcrypt.hash('admin123',10);
  await User.create({name:'Admin',email:'admin@church.local',passwordHash:adminHash,role:'admin'});
  await Member.create({name:'John Doe',role:'Pastor',email:'john@church.local',phone:'080000000'});
  await Event.create({title:'Sunday Service',location:'Main Hall',date:new Date(Date.now()+24*3600*1000),notes:'Weekly Service'});
  await Donation.create({donorName:'Sister May',amount:25,notes:'Offering'});
  console.log('Seed done'); process.exit(0);
}
run().catch(e=>{console.error(e); process.exit(1);});