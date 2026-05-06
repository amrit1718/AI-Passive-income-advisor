import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.GROK_API_KEY;

export const generateRecommendations = async (userData) => {
  if (!apiKey) {
    throw new Error('GROK_API_KEY is missing');
  }

  const prompt = `
    You are an expert financial advisor specializing in passive income.
    Generate a personalized passive income strategy based on the following user data:
    - Monthly Investment: $${userData.monthlyInvestment}
    - Target Passive Income: $${userData.targetIncome}
    - Risk Tolerance: ${userData.riskTolerance}
    - Investment Duration: ${userData.investmentDuration} months
    - Preferred Types: ${userData.preferredTypes.join(', ')}

    Return a JSON object with a key "recommendations" containing an array of recommendation objects. Each object must exactly match this structure:
    {
      "title": "Strategy Name",
      "description": "Detailed explanation of why this fits the user.",
      "expectedROI": "Estimated annual percentage or dollar amount.",
      "riskLevel": "Low/Medium/High",
      "timeToProfitability": "Estimated timeframe",
      "steps": ["Step 1", "Step 2", "Step 3"]
    }
  `;

  try {
    const response = await fetch('https://api.x.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'grok-2',
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
        response_format: { type: 'json_object' },
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      throw new Error(`Grok API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const responseText = data.choices[0].message.content;
    const parsed = JSON.parse(responseText);
    return parsed.recommendations;
  } catch (error) {
    console.error("Grok API Error:", error);
    throw error;
  }
};

export const chatWithGemini = async (history, newMessage) => {
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is missing');
  }

  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro-latest' });

  // Map history to the format Gemini expects if needed, or start a chat session
  const chat = model.startChat({
    history: history.map(msg => ({
      role: msg.role,
      parts: msg.parts
    })),
    systemInstruction: "You are a helpful, professional financial advisor chatbot for the 'AI Passive Income Advisor' app. Keep answers concise, encouraging, and focused on passive income strategies."
  });

  try {
    const result = await chat.sendMessage(newMessage);
    return result.response.text();
  } catch (error) {
    console.error("Gemini API Chat Error:", error);
    throw error;
  }
};
