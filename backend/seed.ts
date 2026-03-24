import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './src/models/userModel';
import connectDB from './src/config/db';

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing users
    await User.deleteMany();

    // Add a sample admin user
    await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'password123',
      role: 'Admin',
    });

    console.log('Database seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
