import express from 'express';
import User from '../models/User.js';
import { generateRecommendations, chatWithAI } from '../services/aiService.js';

const router = express.Router();

// Generate recommendations
router.post('/recommendations', async (req, res) => {
  try {
    const userData = req.body;
    
    const recommendations = await generateRecommendations(userData);
    
    res.json({ success: true, data: recommendations });
  } catch (error) {
    console.error("Recommendations Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Chatbot endpoint
router.post('/chat', async (req, res) => {
  try {
    const { history, message } = req.body;
    
    const reply = await chatWithAI(history || [], message);
    
    res.json({ success: true, reply });
  } catch (error) {
    console.error("Chat Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
