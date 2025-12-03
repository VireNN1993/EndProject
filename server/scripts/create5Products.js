require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const User = require('../models/User');

// 5 מוצרים עם תמונות אמיתיות ומתאימות
// כל תמונה נבחרה בקפידה להתאים למוצר
const fiveProducts = [
  {
    title: 'Wireless Bluetooth Headphones',
    description: 'Premium wireless headphones with noise cancellation, 30-hour battery life, and crystal-clear sound quality. Perfect for music lovers and professionals.',
    price: 129.99,
    category: 'Electronics',
    stock: 50,
    // תמונה אמיתית של אוזניות אלחוטיות
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop&q=80&auto=format'
  },
  {
    title: 'Smart Watch Pro',
    description: 'Advanced smartwatch with fitness tracking, heart rate monitor, GPS, and smartphone notifications. Water-resistant design perfect for active lifestyles.',
    price: 299.99,
    category: 'Electronics',
    stock: 30,
    // תמונה אמיתית של שעון חכם
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop&q=80&auto=format'
  },
  {
    title: 'Mechanical Keyboard RGB',
    description: 'Professional mechanical keyboard with RGB backlighting, Cherry MX switches, and programmable keys. Ideal for gaming and typing enthusiasts.',
    price: 149.99,
    category: 'Electronics',
    stock: 40,
    // תמונה אמיתית של מקלדת מכנית עם RGB
    image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600&h=600&fit=crop&q=80&auto=format'
  },
  {
    title: 'Wireless Mouse Ergonomic',
    description: 'Comfortable wireless mouse with ergonomic design, precision tracking, and long battery life. Perfect for office and home use.',
    price: 29.99,
    category: 'Accessories',
    stock: 100,
    // תמונה אמיתית של עכבר אלחוטי
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&h=600&fit=crop&q=80&auto=format'
  },
  {
    title: 'Portable Power Bank 20000mAh',
    description: 'High-capacity power bank with fast charging, dual USB ports, and LED indicator. Keep your devices powered on the go.',
    price: 34.99,
    category: 'Electronics',
    stock: 80,
    // תמונה אמיתית של פאוור בנק
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f5cf980?w=600&h=600&fit=crop&q=80&auto=format'
  }
];

const create5Products = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mern_project');
    console.log('✅ Connected to MongoDB\n');

    // Find or create an admin user
    let adminUser = await User.findOne({ role: 'admin' });
    
    if (!adminUser) {
      adminUser = await User.findOne();
      
      if (!adminUser) {
        console.log('❌ No users found in database.');
        console.log('💡 Please register a user first, then run this script again.\n');
        await mongoose.connection.close();
        process.exit(1);
      }
      
      adminUser.role = 'admin';
      await adminUser.save();
      console.log(`✅ Using user ${adminUser.email} as admin\n`);
    } else {
      console.log(`✅ Found admin user: ${adminUser.email}\n`);
    }

    // Delete all existing products
    const deletedCount = await Product.deleteMany({});
    console.log(`🗑️  Deleted ${deletedCount.deletedCount} existing products\n`);

    // Add 5 new products
    console.log('📦 Adding 5 products with real product images...\n');
    console.log('='.repeat(60));

    for (const productData of fiveProducts) {
      const product = await Product.create({
        ...productData,
        createdBy: adminUser._id
      });

      console.log(`✅ Added: "${product.title}" - $${product.price}`);
    }

    console.log('\n' + '='.repeat(60));
    console.log(`\n✅ Successfully created 5 products with matching images!`);
    console.log(`📦 Total products in database: ${await Product.countDocuments()}\n`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error(error);
    await mongoose.connection.close();
    process.exit(1);
  }
};

create5Products();
