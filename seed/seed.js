require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('../models/User');
const Product = require('../models/Product');

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected for seeding');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('🧹 Old data cleared');

    // ----- USERS -----
    const users = [
      {
        name: 'Admin User',
        email: 'admin@example.com',
        mobile: '9999999999',
        password: await bcrypt.hash('Admin@123', 10),
        isActive: true,
        isDeleted: false
      },
      {
        name: 'John Doe',
        email: 'john@example.com',
        mobile: '8888888888',
        password: await bcrypt.hash('John@123', 10),
        isActive: true,
        isDeleted: false
      }
    ];

    await User.insertMany(users);
    console.log('👤 Users seeded');

    // ----- PRODUCTS -----
    const products = [
      {
        name: 'iPhone 15',
        description: 'Latest Apple iPhone',
        price: 79999,
        stock: 10,
        image: 'uploads/iphone.png'
      },
      {
        name: 'MacBook Pro',
        description: 'Apple M3 powered laptop',
        price: 199999,
        stock: 5,
        image: 'uploads/macbook.png'
      },
      {
        name: 'AirPods Pro',
        description: 'Noise cancelling earbuds',
        price: 24999,
        stock: 20,
        image: 'uploads/airpods.png'
      }
    ];

    await Product.insertMany(products);
    console.log('📦 Products seeded');

    console.log('🎉 Seeding completed successfully');
    process.exit(0);

  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seed();
