import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from '../models/User.js';
import GroceryItem from '../models/GroceryItem.js';

dotenv.config();

const runSeed = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is missing');
  }

  await mongoose.connect(process.env.MONGO_URI);

  await GroceryItem.deleteMany({});
  await User.deleteMany({});

  const samplePassword = await bcrypt.hash('Password123', 10);
  const user = await User.create({
    name: 'Sample Student',
    email: 'student@example.com',
    password: samplePassword
  });

  await GroceryItem.insertMany([
    {
      user: user._id,
      name: 'Rice',
      category: 'Kitchen',
      quantity: 3,
      unit: 'kg',
      minStockLevel: 5,
      expiryDate: new Date('2026-08-30'),
      notes: 'Monthly refill item'
    },
    {
      user: user._id,
      name: 'Milk',
      category: 'Dairy',
      quantity: 2,
      unit: 'L',
      minStockLevel: 4,
      expiryDate: new Date('2026-06-05'),
      notes: 'Use quickly'
    },
    {
      user: user._id,
      name: 'Bread',
      category: 'Bakery',
      quantity: 1,
      unit: 'pack',
      minStockLevel: 3,
      expiryDate: new Date('2026-06-02'),
      notes: 'Breakfast item'
    },
    {
      user: user._id,
      name: 'Eggs',
      category: 'Dairy',
      quantity: 12,
      unit: 'pcs',
      minStockLevel: 6,
      expiryDate: new Date('2026-06-10'),
      notes: 'Protein stock'
    },
    {
      user: user._id,
      name: 'Tomatoes',
      category: 'Produce',
      quantity: 1,
      unit: 'kg',
      minStockLevel: 2,
      expiryDate: new Date('2026-05-31'),
      notes: 'For daily cooking'
    }
  ]);

  console.log('Seed complete');
  console.log('Login with student@example.com / Password123');

  await mongoose.disconnect();
};

runSeed().catch((error) => {
  console.error('Seed failed:', error.message);
  process.exit(1);
});