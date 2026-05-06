import mongoose from 'mongoose';

const recommendationSchema = new mongoose.Schema({
  title: String,
  description: String,
  expectedROI: String,
  riskLevel: String,
  timeToProfitability: String,
  steps: [String]
});

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: false,
    unique: true,
    sparse: true,
    trim: true
  },
  preferences: {
    monthlyInvestment: Number,
    targetIncome: Number,
    riskTolerance: String,
    investmentDuration: Number,
    preferredTypes: [String]
  },
  savedRecommendations: [recommendationSchema],
  chatHistory: [{
    role: String,
    parts: [{ text: String }]
  }]
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
export default User;
