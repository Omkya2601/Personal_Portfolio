require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('../models/Admin');
const bcrypt = require('bcryptjs');

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio')
  .then(async ()=> {
    await Admin.deleteMany({});
    const email = process.env.ADMIN_EMAIL || 'admin@example.com';
    const pwd = process.env.ADMIN_PASSWORD || 'admin123';
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(pwd, salt);
    await Admin.create({ email, password: hash });
    console.log('Admin created ->', email, pwd);
    process.exit(0);
  })
  .catch(err => { console.error(err); process.exit(1); });
