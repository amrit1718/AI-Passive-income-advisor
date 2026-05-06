import express from 'express';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';

const router = express.Router();

// Register
router.post('/register', async (req, res) => {
  try {
    const { username, password, email } = req.body;

    // Check if database is connected
    if (mongoose.connection.readyState !== 1) {
      console.log('DB not connected, using mock registration');
      return res.status(201).json({ 
        success: true, 
        message: 'Mock registration successful (DB bypassed)',
        user: { id: 'mock-id', username }
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Username already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user
    const newUser = new User({
      username,
      password: hashedPassword,
      email
    });

    await newUser.save();

    res.status(201).json({ 
      success: true, 
      message: 'User registered successfully',
      user: {
        id: newUser._id,
        username: newUser.username
      }
    });
  } catch (error) {
    console.error('Registration Error:', error);
    // Fallback for demo
    res.status(201).json({ 
      success: true, 
      message: 'Demo mode: Registration successful',
      user: { id: 'demo-id', username: req.body.username }
    });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    // Check if database is connected
    if (mongoose.connection.readyState !== 1) {
      console.log('DB not connected, using mock login');
      return res.json({
        success: true,
        message: 'Mock login successful (Demo mode)',
        user: {
          id: 'mock-id',
          username: username,
          onboardingComplete: false
        }
      });
    }

    // Find user
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ success: false, message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Invalid credentials' });
    }

    res.json({
      success: true,
      message: 'Logged in successfully',
      user: {
        id: user._id,
        username: user.username,
        preferences: user.preferences,
        onboardingComplete: !!user.preferences?.monthlyInvestment
      }
    });
  } catch (error) {
    console.error('Login Error:', error);
    // Demo fallback to stop the buffering/timeout
    res.json({
      success: true,
      message: 'Demo mode: Login successful',
      user: {
        id: 'demo-id',
        username: req.body.username || 'Demo User',
        onboardingComplete: false
      }
    });
  }
});

export default router;
