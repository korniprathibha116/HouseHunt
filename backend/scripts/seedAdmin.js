const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
require('dotenv').config();

const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/househunt';

const run = async () => {
  await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
  const existing = await User.findOne({ email: 'admin@househunt.local' });
  if (existing) {
    console.log('Admin user already exists');
    process.exit(0);
  }
  const salt = await bcrypt.genSalt(10);
  const hashed = await bcrypt.hash('Password123!', salt);
  const admin = await User.create({ name: 'Admin', email: 'admin@househunt.local', password: hashed, role: 'admin' });
  console.log('Admin created:', admin.email);
  process.exit(0);
};

run().catch(err => { console.error(err); process.exit(1); });
