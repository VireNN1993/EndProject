require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

const listUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mern_project');
    console.log('Connected to MongoDB\n');
    
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    
    if (users.length === 0) {
      console.log('No users found in database.');
    } else {
      console.log(`Found ${users.length} user(s):\n`);
      console.log('='.repeat(80));
      users.forEach((user, index) => {
        console.log(`\n${index + 1}. User Details:`);
        console.log(`   Name: ${user.firstname} ${user.lastname}`);
        console.log(`   Email: ${user.email}`);
        console.log(`   Role: ${user.role.toUpperCase()}`);
        console.log(`   Created: ${user.createdAt.toLocaleString()}`);
        console.log(`   ID: ${user._id}`);
      });
      console.log('\n' + '='.repeat(80));
      
      const adminUsers = users.filter(u => u.role === 'admin');
      if (adminUsers.length > 0) {
        console.log(`\n✅ Admin users (${adminUsers.length}):`);
        adminUsers.forEach(admin => {
          console.log(`   - ${admin.email}`);
        });
      }
    }
    
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

listUsers();

