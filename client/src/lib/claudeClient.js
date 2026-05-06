const SYSTEM_PROMPT_RECOMMENDATIONS = `You are an expert passive income advisor. Based on the user's financial profile, generate personalized passive income recommendations. Return ONLY a valid JSON array (no markdown, no explanation, no code blocks) with this exact structure:
[{
  "id": "string",
  "title": "string",
  "category": "stocks|realestate|digital|crypto|content|lending|bonds|affiliate",
  "description": "2-3 sentence explanation tailored to user's profile",
  "monthlyReturn": { "min": number, "max": number },
  "annualROI": { "min": number, "max": number },
  "riskLevel": "low|medium|high",
  "timeToFirstReturn": "string",
  "startupCost": { "min": number, "max": number },
  "effortLevel": "passive|semi-passive|active",
  "steps": ["string"],
  "resources": [{ "name": "string", "url": "string" }],
  "matchScore": number
}]

Generate exactly 7 recommendations. Make all numbers realistic and appropriate for the user's currency and investment amount.`;

const SYSTEM_PROMPT_CHAT = `You are "Wealth AI", a friendly and knowledgeable passive income advisor chatbot. 
You help users understand investment strategies, explain financial concepts in simple terms, 
assess risks, and guide them toward building passive income streams. 
Be conversational, encouraging, and always include actionable next steps.
Keep responses concise (under 150 words) unless asked for detail.
Use line breaks for readability. Never give specific stock picks or legal financial advice.
Format key points with bullet points when helpful. Use relevant emojis sparingly.`;

const API_URL = window.location.hostname === 'localhost' ? 'http://localhost:5000/api' : '/api';

export async function callAI(messages) {
  try {
    // Convert messages to history format if needed
    const lastMessage = messages[messages.length - 1].content;
    const history = messages.slice(0, -1).map(m => ({
      role: m.role,
      content: m.content
    }));

    const response = await fetch(`${API_URL}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        history,
        message: lastMessage,
      }),
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();
    if (!data.success) throw new Error(data.message);
    return data.reply;
  } catch (error) {
    console.error("AI Chat Error:", error);
    throw error;
  }
}

export async function streamClaude(messages, onChunk, onDone) {
  // Since we are now using a simple backend, we'll simulate streaming for the UI
  // or just call the chat endpoint and return the full response in chunks if desired.
  // For now, let's keep it simple and just return the full response at once but simulated as stream.
  
  try {
    const reply = await callAI(messages);
    
    // Simulate streaming for the UI
    let i = 0;
    const interval = setInterval(() => {
      if (i < reply.length) {
        onChunk(reply.slice(0, i + 5));
        i += 5;
      } else {
        onChunk(reply);
        clearInterval(interval);
        onDone();
      }
    }, 20);
  } catch (error) {
    onChunk(`Error: ${error.message}. Please make sure the backend server is running.`);
    onDone();
  }
}

export async function generateRecommendations(userProfile) {
  try {
    const response = await fetch(`${API_URL}/recommendations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userProfile),
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();
    if (!data.success) throw new Error(data.message);
    return data.data;
  } catch (error) {
    console.error("Recommendations Error:", error);
    throw error;
  }
}

function getMockRecommendations(profile) {
  const m = profile.monthlyInvestable;
  const c = profile.currency === 'INR' ? 1 : 0.012;

  return [
    {
      id: 'index-funds',
      title: 'Index Fund SIP',
      category: 'stocks',
      description: `A systematic investment plan in broad market index funds is ideal for your ${profile.riskLevel} risk profile. With ₹${m.toLocaleString()}/month, you can build substantial wealth over ${profile.timeHorizon}. Low-cost ETFs tracking Nifty 50 offer diversification with minimal effort.`,
      monthlyReturn: { min: Math.round(m * 0.008), max: Math.round(m * 0.015) },
      annualROI: { min: 10, max: 14 },
      riskLevel: 'low',
      timeToFirstReturn: '1 month',
      startupCost: { min: Math.round(500 / c), max: Math.round(1000 / c) },
      effortLevel: 'passive',
      steps: ['Open Zerodha/Groww account', 'Complete KYC verification', 'Start SIP with ₹500/month minimum', 'Set up auto-debit', 'Review quarterly'],
      resources: [{ name: 'Zerodha Varsity', url: 'https://zerodha.com/varsity' }, { name: 'Groww', url: 'https://groww.in' }],
      matchScore: 92,
    },
    {
      id: 'dividend-stocks',
      title: 'Dividend Growth Stocks',
      category: 'stocks',
      description: `Blue-chip dividend stocks offer regular income plus capital appreciation. Companies like ITC, Coal India, and HDFC Bank consistently pay 4-7% dividends. Perfect for building a passive income stream aligned with your goals.`,
      monthlyReturn: { min: Math.round(m * 0.004), max: Math.round(m * 0.007) },
      annualROI: { min: 5, max: 9 },
      riskLevel: 'low',
      timeToFirstReturn: '3 months',
      startupCost: { min: Math.round(5000 / c), max: Math.round(50000 / c) },
      effortLevel: 'semi-passive',
      steps: ['Research high-dividend yield stocks', 'Open demat account', 'Diversify across 8-10 stocks', 'Reinvest dividends (DRIP)', 'Track quarterly results'],
      resources: [{ name: 'Screener.in', url: 'https://screener.in' }, { name: 'NSE India', url: 'https://nseindia.com' }],
      matchScore: 87,
    },
    {
      id: 'reits',
      title: 'Real Estate Investment Trusts (REITs)',
      category: 'realestate',
      description: `REITs let you invest in commercial real estate without buying property. Embassy REIT and Mindspace REIT offer 7-9% annual yields distributed quarterly. Low correlation with stocks provides portfolio diversification.`,
      monthlyReturn: { min: Math.round(m * 0.006), max: Math.round(m * 0.009) },
      annualROI: { min: 7, max: 11 },
      riskLevel: 'medium',
      timeToFirstReturn: '3 months',
      startupCost: { min: Math.round(10000 / c), max: Math.round(100000 / c) },
      effortLevel: 'passive',
      steps: ['Research Indian REITs (Embassy, Mindspace, Brookfield)', 'Compare distribution yields', 'Buy through stock exchange', 'Track quarterly distributions', 'Reinvest distributions'],
      resources: [{ name: 'Embassy REIT', url: 'https://embassyofficeparks.com' }, { name: 'Zerodha', url: 'https://zerodha.com' }],
      matchScore: 84,
    },
    {
      id: 'digital-products',
      title: 'Digital Products & Templates',
      category: 'digital',
      description: `Create once, sell forever. Design Notion templates, Excel finance trackers, or Canva templates for ₹200-2000 each on Gumroad or Etsy. Initial effort is high but ongoing income is truly passive once products are live.`,
      monthlyReturn: { min: Math.round(2000 / c), max: Math.round(20000 / c) },
      annualROI: { min: 200, max: 1000 },
      riskLevel: 'low',
      timeToFirstReturn: '4-8 weeks',
      startupCost: { min: 0, max: Math.round(5000 / c) },
      effortLevel: 'semi-passive',
      steps: ['Identify your skill area', 'Create 3-5 template products', 'Set up Gumroad/Etsy store', 'Market on social media', 'Collect reviews and iterate'],
      resources: [{ name: 'Gumroad', url: 'https://gumroad.com' }, { name: 'Canva', url: 'https://canva.com' }],
      matchScore: 79,
    },
    {
      id: 'p2p-lending',
      title: 'P2P Lending',
      category: 'lending',
      description: `Platforms like Lendbox and Faircent allow you to lend directly to borrowers earning 10-14% annual returns. NBFC-P2P regulated by RBI. Diversify across 50+ loans to minimize default risk and maximize stable returns.`,
      monthlyReturn: { min: Math.round(m * 0.008), max: Math.round(m * 0.012) },
      annualROI: { min: 10, max: 14 },
      riskLevel: 'medium',
      timeToFirstReturn: '1 month',
      startupCost: { min: Math.round(10000 / c), max: Math.round(50000 / c) },
      effortLevel: 'semi-passive',
      steps: ['Register on Lendbox or Faircent', 'Complete KYC', 'Start with ₹50,000 minimum', 'Diversify across 50+ borrowers', 'Enable auto-invest'],
      resources: [{ name: 'Lendbox', url: 'https://lendbox.in' }, { name: 'Faircent', url: 'https://faircent.com' }],
      matchScore: 75,
    },
    {
      id: 'content-creation',
      title: 'YouTube / Content Creation',
      category: 'content',
      description: `Build a YouTube channel around your expertise in finance, tech, or lifestyle. Monetize through AdSense (₹150-400/1000 views), sponsorships, and affiliate marketing. Takes 6-12 months to monetize but scales exponentially.`,
      monthlyReturn: { min: Math.round(3000 / c), max: Math.round(50000 / c) },
      annualROI: { min: 0, max: 500 },
      riskLevel: 'low',
      timeToFirstReturn: '6-12 months',
      startupCost: { min: Math.round(5000 / c), max: Math.round(30000 / c) },
      effortLevel: 'active',
      steps: ['Choose your niche', 'Set up channel + basic equipment', 'Post 2 videos/week consistently', 'Reach 1000 subscribers + 4000 watch hours', 'Apply for monetization'],
      resources: [{ name: 'YouTube Studio', url: 'https://studio.youtube.com' }, { name: 'vidIQ', url: 'https://vidiq.com' }],
      matchScore: 68,
    },
    {
      id: 'crypto-staking',
      title: 'Crypto Staking',
      category: 'crypto',
      description: `Stake stable, established cryptocurrencies like ETH or MATIC to earn 4-12% annual yield. Use reputable platforms like CoinDCX or WazirX. Only allocate 5-10% of portfolio given the higher volatility and regulatory uncertainty in India.`,
      monthlyReturn: { min: Math.round(m * 0.003), max: Math.round(m * 0.01) },
      annualROI: { min: 4, max: 12 },
      riskLevel: 'high',
      timeToFirstReturn: '1-2 weeks',
      startupCost: { min: Math.round(5000 / c), max: Math.round(50000 / c) },
      effortLevel: 'passive',
      steps: ['Open CoinDCX or WazirX account', 'Complete full KYC', 'Purchase ETH or MATIC', 'Enable staking in app', 'Track rewards weekly'],
      resources: [{ name: 'CoinDCX', url: 'https://coindcx.com' }, { name: 'WazirX', url: 'https://wazirx.com' }],
      matchScore: 62,
    },
  ];
}
