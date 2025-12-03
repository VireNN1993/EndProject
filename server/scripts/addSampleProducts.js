require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const User = require('../models/User');

// Product images from Unsplash (free, high-quality images)
const productImages = {
  'Wireless Bluetooth Headphones': 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop',
  'Smart Watch Pro': 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop',
  'Laptop Stand Adjustable': 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&h=800&fit=crop',
  'Mechanical Keyboard RGB': 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=800&h=800&fit=crop',
  'Wireless Mouse Ergonomic': 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=800&h=800&fit=crop',
  'USB-C Hub Multiport': 'https://images.unsplash.com/photo-1587825143138-066a8f9b2c75?w=800&h=800&fit=crop',
  'Portable Power Bank 20000mAh': 'https://images.unsplash.com/photo-1609091839311-d5365f5cf980?w=800&h=800&fit=crop',
  'Webcam HD 1080p': 'https://images.unsplash.com/photo-1587825143138-4c471b9c2d4c?w=800&h=800&fit=crop',
  'Desk Organizer Set': 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=800&fit=crop',
  'Monitor Stand with Storage': 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&h=800&fit=crop',
  'Wireless Charging Pad': 'https://images.unsplash.com/photo-1609091839311-d5365f5cf980?w=800&h=800&fit=crop',
  'Laptop Backpack Professional': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=800&fit=crop',
  'External SSD 1TB': 'https://images.unsplash.com/photo-1587825143138-066a8f9b2c75?w=800&h=800&fit=crop',
  'Desk Lamp LED': 'https://images.unsplash.com/photo-1507473885765-e6ed657a0f43?w=800&h=800&fit=crop',
  'Gaming Mouse Pad XL': 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=800&h=800&fit=crop',
  'USB-C Cable Set': 'https://images.unsplash.com/photo-1587825143138-066a8f9b2c75?w=800&h=800&fit=crop',
  'Tablet Stand Adjustable': 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&h=800&fit=crop',
  'Noise Cancelling Earbuds': 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop',
  'Monitor Mount Dual': 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&h=800&fit=crop',
  'Smartphone Case Protective': 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=800&fit=crop'
};

const sampleProducts = [
  {
    title: 'Wireless Bluetooth Headphones',
    description: 'Premium wireless headphones with noise cancellation, 30-hour battery life, and crystal-clear sound quality. Perfect for music lovers and professionals.',
    price: 129.99,
    category: 'Electronics',
    stock: 50,
    image: productImages['Wireless Bluetooth Headphones']
  },
  {
    title: 'Smart Watch Pro',
    description: 'Advanced smartwatch with fitness tracking, heart rate monitor, GPS, and smartphone notifications. Water-resistant design perfect for active lifestyles.',
    price: 299.99,
    category: 'Electronics',
    stock: 30,
    image: productImages['Smart Watch Pro']
  },
  {
    title: 'Laptop Stand Adjustable',
    description: 'Ergonomic aluminum laptop stand with adjustable height and angle. Improves posture and workspace organization. Compatible with all laptop sizes.',
    price: 49.99,
    category: 'Accessories',
    stock: 75,
    image: productImages['Laptop Stand Adjustable']
  },
  {
    title: 'Mechanical Keyboard RGB',
    description: 'Professional mechanical keyboard with RGB backlighting, Cherry MX switches, and programmable keys. Ideal for gaming and typing enthusiasts.',
    price: 149.99,
    category: 'Electronics',
    stock: 40,
    image: productImages['Mechanical Keyboard RGB']
  },
  {
    title: 'Wireless Mouse Ergonomic',
    description: 'Comfortable wireless mouse with ergonomic design, precision tracking, and long battery life. Perfect for office and home use.',
    price: 29.99,
    category: 'Accessories',
    stock: 100,
    image: productImages['Wireless Mouse Ergonomic']
  },
  {
    title: 'USB-C Hub Multiport',
    description: '7-in-1 USB-C hub with HDMI, USB 3.0 ports, SD card reader, and power delivery. Expand your laptop connectivity instantly.',
    price: 39.99,
    category: 'Accessories',
    stock: 60,
    image: productImages['USB-C Hub Multiport']
  },
  {
    title: 'Portable Power Bank 20000mAh',
    description: 'High-capacity power bank with fast charging, dual USB ports, and LED indicator. Keep your devices powered on the go.',
    price: 34.99,
    category: 'Electronics',
    stock: 80,
    image: productImages['Portable Power Bank 20000mAh']
  },
  {
    title: 'Webcam HD 1080p',
    description: 'Professional HD webcam with auto-focus, noise reduction, and privacy shutter. Perfect for video calls and streaming.',
    price: 79.99,
    category: 'Electronics',
    stock: 45,
    image: productImages['Webcam HD 1080p']
  },
  {
    title: 'Desk Organizer Set',
    description: 'Modern desk organizer with multiple compartments for pens, papers, and office supplies. Keeps your workspace tidy and organized.',
    price: 24.99,
    category: 'Accessories',
    stock: 90,
    image: productImages['Desk Organizer Set']
  },
  {
    title: 'Monitor Stand with Storage',
    description: 'Sleek monitor stand with built-in storage compartments and cable management. Elevates your monitor for better ergonomics.',
    price: 59.99,
    category: 'Accessories',
    stock: 55,
    image: productImages['Monitor Stand with Storage']
  },
  {
    title: 'Wireless Charging Pad',
    description: 'Fast wireless charging pad compatible with all Qi-enabled devices. Sleek design with LED charging indicator.',
    price: 19.99,
    category: 'Electronics',
    stock: 120,
    image: productImages['Wireless Charging Pad']
  },
  {
    title: 'Laptop Backpack Professional',
    description: 'Durable laptop backpack with padded compartment, multiple pockets, and water-resistant material. Perfect for professionals and students.',
    price: 69.99,
    category: 'Accessories',
    stock: 35,
    image: productImages['Laptop Backpack Professional']
  },
  {
    title: 'External SSD 1TB',
    description: 'High-speed external SSD with USB-C connectivity, fast transfer speeds, and compact design. Perfect for backups and file storage.',
    price: 119.99,
    category: 'Electronics',
    stock: 25,
    image: productImages['External SSD 1TB']
  },
  {
    title: 'Desk Lamp LED',
    description: 'Adjustable LED desk lamp with multiple brightness levels, color temperature control, and USB charging port. Eye-friendly lighting solution.',
    price: 44.99,
    category: 'Accessories',
    stock: 65,
    image: productImages['Desk Lamp LED']
  },
  {
    title: 'Gaming Mouse Pad XL',
    description: 'Large gaming mouse pad with smooth surface, stitched edges, and non-slip base. Enhances precision and gaming performance.',
    price: 14.99,
    category: 'Accessories',
    stock: 150,
    image: productImages['Gaming Mouse Pad XL']
  },
  {
    title: 'USB-C Cable Set',
    description: 'Premium USB-C cable set with fast charging support, data transfer, and durable braided design. Includes multiple lengths.',
    price: 16.99,
    category: 'Accessories',
    stock: 200,
    image: productImages['USB-C Cable Set']
  },
  {
    title: 'Tablet Stand Adjustable',
    description: 'Versatile tablet stand with adjustable angles, foldable design, and universal compatibility. Perfect for reading and video watching.',
    price: 22.99,
    category: 'Accessories',
    stock: 70,
    image: productImages['Tablet Stand Adjustable']
  },
  {
    title: 'Noise Cancelling Earbuds',
    description: 'True wireless earbuds with active noise cancellation, 8-hour battery life, and premium sound quality. Perfect for commuters.',
    price: 89.99,
    category: 'Electronics',
    stock: 50,
    image: productImages['Noise Cancelling Earbuds']
  },
  {
    title: 'Monitor Mount Dual',
    description: 'Dual monitor mount with gas spring arms, VESA compatibility, and cable management. Maximize your workspace efficiency.',
    price: 129.99,
    category: 'Accessories',
    stock: 20,
    image: productImages['Monitor Mount Dual']
  },
  {
    title: 'Smartphone Case Protective',
    description: 'Rugged smartphone case with shock absorption, screen protection, and wireless charging compatibility. Keep your phone safe.',
    price: 24.99,
    category: 'Accessories',
    stock: 180,
    image: productImages['Smartphone Case Protective']
  }
];

const addSampleProducts = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mern_project');
    console.log('✅ Connected to MongoDB\n');

    // Find or create an admin user
    let adminUser = await User.findOne({ role: 'admin' });
    
    if (!adminUser) {
      // If no admin exists, use the first user or create a default admin
      adminUser = await User.findOne();
      
      if (!adminUser) {
        console.log('❌ No users found in database.');
        console.log('💡 Please register a user first, then run this script again.\n');
        await mongoose.connection.close();
        process.exit(1);
      }
      
      // Make the first user an admin
      adminUser.role = 'admin';
      await adminUser.save();
      console.log(`✅ Using user ${adminUser.email} as admin\n`);
    } else {
      console.log(`✅ Found admin user: ${adminUser.email}\n`);
    }

    // Check if products already exist
    const existingProducts = await Product.countDocuments();
    if (existingProducts > 0) {
      console.log(`⚠️  Found ${existingProducts} existing products in database.`);
      console.log('   Adding new products...\n');
    }

    // Add sample products
    let addedCount = 0;
    let skippedCount = 0;

    for (const productData of sampleProducts) {
      // Check if product with same title already exists
      const existingProduct = await Product.findOne({ title: productData.title });
      
      if (existingProduct) {
        console.log(`⏭️  Skipped: "${productData.title}" (already exists)`);
        skippedCount++;
        continue;
      }

      const product = await Product.create({
        ...productData,
        createdBy: adminUser._id
      });

      console.log(`✅ Added: "${product.title}" - $${product.price}`);
      addedCount++;
    }

    console.log('\n' + '='.repeat(60));
    console.log(`\n✅ Successfully added ${addedCount} products`);
    if (skippedCount > 0) {
      console.log(`⏭️  Skipped ${skippedCount} products (already exist)`);
    }
    console.log(`\n📦 Total products in database: ${await Product.countDocuments()}\n`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error(error);
    await mongoose.connection.close();
    process.exit(1);
  }
};

addSampleProducts();

