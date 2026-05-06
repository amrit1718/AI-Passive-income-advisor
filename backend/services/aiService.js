import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config({ path: path.join(path.dirname(fileURLToPath(import.meta.url)), '../.env') });

const apiKey = process.env.GROK_API_KEY?.trim();

export const generateRecommendations = async (userData) => {
  console.log("Generating recommendations for user via Groq API...");

  if (!apiKey || apiKey === 'your_anthropic_api_key_here') {
    return generatePersonalizedMock(userData);
  }

  const prompt = `
    You are an expert financial advisor specializing in passive income.
    Generate a personalized passive income strategy based on the following user data:
    - Monthly Investment: $${userData.monthlyInvestable || userData.monthlyInvestment || 500}
    - Target Passive Income: $${userData.goals ? userData.goals.join(', ') : 'Wealth Building'}
    - Risk Tolerance: ${userData.riskLevel || userData.riskTolerance || 'Medium'}
    - Investment Duration: ${userData.timeHorizon || 'Long term'}
    
    Return a JSON object with a key "recommendations" containing an array of 5-7 recommendation objects. Each object must exactly match this structure:
    {
      "id": "unique-id-string",
      "title": "Strategy Name",
      "category": "stocks|realestate|digital|crypto|content|lending|bonds|affiliate",
      "description": "Detailed explanation of why this fits the user.",
      "monthlyReturn": { "min": number, "max": number },
      "annualROI": { "min": number, "max": number },
      "riskLevel": "low|medium|high",
      "timeToFirstReturn": "Estimated timeframe",
      "startupCost": { "min": number, "max": number },
      "effortLevel": "passive|semi-passive|active",
      "steps": ["Step 1", "Step 2", "Step 3"],
      "matchScore": number (0-100)
    }
  `;

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: 'You are a professional financial advisor. Always return valid JSON.'
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        response_format: { type: 'json_object' }
      }),
    });

    if (response.ok) {
      const data = await response.json();
      const responseText = data.choices[0].message.content;
      const parsed = JSON.parse(responseText);
      return parsed.recommendations;
    } else {
      const errorText = await response.text();
      console.error(`Groq Recs API Error: ${response.status} - ${errorText}`);
      return generatePersonalizedMock(userData);
    }
  } catch (error) {
    console.error(`Groq Recs Fetch Error:`, error.message);
    return generatePersonalizedMock(userData);
  }
};

export const chatWithAI = async (history, newMessage) => {
  console.log("Chatting with AI for message:", newMessage);
  
  if (!apiKey || apiKey === 'your_anthropic_api_key_here') {
    return "I'm currently in demo mode. How can I help you today?";
  }

  // Ensure history is in the correct format for Groq
  const messages = [
    {
      role: 'system',
      content: "You are 'Wealth AI', a friendly and knowledgeable passive income advisor. Help users understand investment strategies and financial concepts. Be conversational and encouraging."
    },
    ...history.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'assistant',
      content: msg.content || (msg.parts && msg.parts[0] ? msg.parts[0].text : "")
    })),
    {
      role: 'user',
      content: newMessage
    }
  ];

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages,
        temperature: 0.7,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      console.log("Groq Chat Success");
      return data.choices[0].message.content;
    } else {
      const errorText = await response.text();
      console.error(`Groq Chat API Error: ${response.status} - ${errorText}`);
    }
  } catch (error) {
    console.error("Groq Chat Fetch Error:", error.message);
  }
  
  return "I'm having a bit of trouble reaching my main servers, but I'm here to help with general financial advice! Passive income often involves stocks, real estate, or digital products. Which one interests you most?";
};

function generatePersonalizedMock(userData) {
  const m = userData.monthlyInvestable || userData.monthlyInvestment || 5000;
  const risk = (userData.riskLevel || userData.riskTolerance || 'medium').toLowerCase();
  
  return [
    {
      id: 'index-funds-fallback',
      title: 'Global Index Fund Strategy',
      category: 'stocks',
      description: `A diversified approach to the stock market, tailored for your ${risk} risk profile.`,
      monthlyReturn: { min: Math.round(m * 0.007), max: Math.round(m * 0.012) },
      annualROI: { min: 8, max: 12 },
      riskLevel: 'low',
      timeToFirstReturn: '1 month',
      startupCost: { min: 100, max: 1000 },
      effortLevel: 'passive',
      steps: ['Open brokerage account', 'Set up automatic SIP', 'Invest in global ETFs'],
      matchScore: 95
    },
    {
      id: 'reits-fallback',
      title: 'Commercial REIT Portfolio',
      category: 'realestate',
      description: `Passive exposure to high-quality commercial real estate dividends.`,
      monthlyReturn: { min: Math.round(m * 0.005), max: Math.round(m * 0.008) },
      annualROI: { min: 6, max: 10 },
      riskLevel: 'medium',
      timeToFirstReturn: '3 months',
      startupCost: { min: 500, max: 5000 },
      effortLevel: 'passive',
      steps: ['Research REIT yields', 'Purchase through brokerage', 'Reinvest dividends'],
      matchScore: 88
    }
  ];
}
