require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');

// Product images - Using placeholder.com for reliable product images
// These are placeholder images that will work consistently
// For production, you should replace these with actual product photos
const productImages = {
  // Electronics - using placeholder with product name
  'Wireless Bluetooth Headphones': 'https://via.placeholder.com/600x600/6366f1/ffffff?text=Headphones',
  'Smart Watch Pro': 'https://via.placeholder.com/600x600/6366f1/ffffff?text=Smart+Watch',
  'Mechanical Keyboard RGB': 'https://via.placeholder.com/600x600/6366f1/ffffff?text=Keyboard',
  'Wireless Mouse Ergonomic': 'https://via.placeholder.com/600x600/6366f1/ffffff?text=Mouse',
  'Portable Power Bank 20000mAh': 'https://via.placeholder.com/600x600/6366f1/ffffff?text=Power+Bank',
  'Webcam HD 1080p': 'https://via.placeholder.com/600x600/6366f1/ffffff?text=Webcam',
  'Wireless Charging Pad': 'https://via.placeholder.com/600x600/6366f1/ffffff?text=Charger',
  'External SSD 1TB': 'https://via.placeholder.com/600x600/6366f1/ffffff?text=SSD',
  'Noise Cancelling Earbuds': 'https://via.placeholder.com/600x600/6366f1/ffffff?text=Earbuds',
  'USB-C Hub Multiport': 'https://via.placeholder.com/600x600/6366f1/ffffff?text=USB+Hub',
  'USB-C Cable Set': 'https://via.placeholder.com/600x600/6366f1/ffffff?text=Cables',
  
  // Accessories
  'Laptop Stand Adjustable': 'https://via.placeholder.com/600x600/6366f1/ffffff?text=Laptop+Stand',
  'Desk Organizer Set': 'https://via.placeholder.com/600x600/6366f1/ffffff?text=Organizer',
  'Monitor Stand with Storage': 'https://via.placeholder.com/600x600/6366f1/ffffff?text=Monitor+Stand',
  'Laptop Backpack Professional': 'https://via.placeholder.com/600x600/6366f1/ffffff?text=Backpack',
  'Desk Lamp LED': 'https://via.placeholder.com/600x600/6366f1/ffffff?text=Desk+Lamp',
  'Gaming Mouse Pad XL': 'https://via.placeholder.com/600x600/6366f1/ffffff?text=Mouse+Pad',
  'Tablet Stand Adjustable': 'https://via.placeholder.com/600x600/6366f1/ffffff?text=Tablet+Stand',
  'Monitor Mount Dual': 'https://via.placeholder.com/600x600/6366f1/ffffff?text=Monitor+Mount',
  'Smartphone Case Protective': 'https://via.placeholder.com/600x600/6366f1/ffffff?text=Phone+Case'
};

const updateProductImages = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mern_project');
    console.log('✅ Connected to MongoDB\n');

    const products = await Product.find();
    
    if (products.length === 0) {
      console.log('❌ No products found in database.');
      console.log('💡 Please add products first using addSampleProducts.js\n');
      await mongoose.connection.close();
      process.exit(1);
    }

    console.log(`📦 Found ${products.length} products to update\n`);
    console.log('='.repeat(60));

    let updatedCount = 0;
    let skippedCount = 0;

    for (const product of products) {
      // Get image URL for this product
      const imageUrl = productImages[product.title];
      
      if (!imageUrl) {
        console.log(`⚠️  No image found for: "${product.title}"`);
        skippedCount++;
        continue;
      }

      // Always update to ensure we have the latest correct image
      product.image = imageUrl;
      await product.save();

      console.log(`✅ Updated: "${product.title}"`);
      updatedCount++;
    }

    console.log('\n' + '='.repeat(60));
    console.log(`\n✅ Successfully updated ${updatedCount} products with images`);
    if (skippedCount > 0) {
      console.log(`⏭️  Skipped ${skippedCount} products`);
    }
    console.log('\n📸 All products now have images!\n');

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error(error);
    await mongoose.connection.close();
    process.exit(1);
  }
};

updateProductImages();

