require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');

const checkProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mern_project');
    console.log('✅ Connected to MongoDB\n');

    const products = await Product.find();
    
    console.log(`📦 Found ${products.length} products in database:\n`);
    
    if (products.length === 0) {
      console.log('❌ No products found!');
      console.log('💡 Run: node scripts/create5Products.js to add products\n');
    } else {
      console.log('='.repeat(60));
      products.forEach((product, index) => {
        console.log(`${index + 1}. ${product.title}`);
        console.log(`   Price: $${product.price}`);
        console.log(`   Category: ${product.category}`);
        console.log(`   Stock: ${product.stock}`);
        console.log(`   Image: ${product.image ? '✅' : '❌'}`);
        console.log('');
      });
      console.log('='.repeat(60));
    }

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    await mongoose.connection.close();
    process.exit(1);
  }
};

checkProducts();
