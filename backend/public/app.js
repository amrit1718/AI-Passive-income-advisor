// DOM Elements
const profileForm = document.getElementById('profileForm');
const submitBtn = document.getElementById('submitBtn');
const chartWrapper = document.getElementById('chartWrapper');
const loadingIndicator = document.getElementById('loadingIndicator');
const emptyState = document.getElementById('emptyState');
const recommendationsGrid = document.getElementById('recommendationsGrid');

const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotWindow = document.getElementById('chatbotWindow');
const chatbotClose = document.getElementById('chatbotClose');
const chatbotForm = document.getElementById('chatbotForm');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotMessages = document.getElementById('chatbotMessages');

let financialChart = null;
let chatHistory = [{ role: 'model', parts: [{ text: "Hi! I am your AI financial assistant. Ask me anything about passive income or your personalized strategies." }] }];

// Form Submission
profileForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const monthlyInvestment = document.getElementById('monthlyInvestment').value;
  const targetIncome = document.getElementById('targetIncome').value;
  const riskTolerance = document.getElementById('riskTolerance').value;
  const investmentDuration = document.getElementById('investmentDuration').value;
  
  const preferredTypesSelect = document.getElementById('preferredTypes');
  const preferredTypes = Array.from(preferredTypesSelect.selectedOptions).map(opt => opt.value);

  const userData = {
    monthlyInvestment: Number(monthlyInvestment),
    targetIncome: Number(targetIncome),
    riskTolerance,
    investmentDuration: Number(investmentDuration),
    preferredTypes
  };

  // UI State Update
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<div class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Analyzing...';
  emptyState.classList.add('hidden');
  recommendationsGrid.innerHTML = '';
  chartWrapper.classList.add('hidden');
  loadingIndicator.classList.remove('hidden');

  try {
    const res = await fetch('/api/recommendations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    const result = await res.json();

    if (result.success) {
      renderChart(userData);
      renderRecommendations(result.data);
    } else {
      alert("Error generating strategies: " + result.message);
      emptyState.classList.remove('hidden');
    }
  } catch (error) {
    console.error(error);
    alert("Network error. Is the server running?");
    emptyState.classList.remove('hidden');
  } finally {
    loadingIndicator.classList.add('hidden');
    submitBtn.disabled = false;
    submitBtn.innerHTML = 'Generate Strategies';
  }
});

function renderRecommendations(recs) {
  recommendationsGrid.innerHTML = '';
  recs.forEach((rec, idx) => {
    const stepsHtml = rec.steps.map(s => `<li class="mb-2">${s}</li>`).join('');
    
    const card = document.createElement('div');
    card.className = 'bg-white/60 backdrop-blur-2xl border border-white/50 shadow-glass-sm rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glass group';
    card.innerHTML = `
      <h3 class="text-xl font-bold text-brand-primary mb-2">${rec.title}</h3>
      <p class="text-brand-textMuted text-sm mb-5 line-clamp-2">${rec.description}</p>
      
      <div class="grid grid-cols-2 gap-4 mb-5">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-brand-accentLime/30 text-green-700 flex items-center justify-center shadow-inner">
            <i class="fa-solid fa-arrow-trend-up"></i>
          </div>
          <div>
            <span class="block text-[10px] uppercase font-bold text-brand-textMuted tracking-wider">Expected ROI</span>
            <strong class="text-sm text-brand-text">${rec.expectedROI}</strong>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-brand-accentPeach/40 text-orange-700 flex items-center justify-center shadow-inner">
            <i class="fa-solid fa-shield-halved"></i>
          </div>
          <div>
            <span class="block text-[10px] uppercase font-bold text-brand-textMuted tracking-wider">Risk Level</span>
            <strong class="text-sm text-brand-text">${rec.riskLevel}</strong>
          </div>
        </div>
        <div class="flex items-center gap-3 col-span-2">
          <div class="w-10 h-10 rounded-full bg-brand-accentPurple/30 text-purple-700 flex items-center justify-center shadow-inner">
            <i class="fa-regular fa-clock"></i>
          </div>
          <div>
            <span class="block text-[10px] uppercase font-bold text-brand-textMuted tracking-wider">Time to Profit</span>
            <strong class="text-sm text-brand-text">${rec.timeToProfitability}</strong>
          </div>
        </div>
      </div>

      <div class="hidden mt-4 pt-4 border-t border-white/60 animate-fade-in" id="details-${idx}">
        <p class="text-sm text-brand-text mb-4 leading-relaxed">${rec.description}</p>
        <h4 class="font-bold text-sm text-brand-secondary mb-3">Action Plan:</h4>
        <ol class="list-decimal pl-5 text-sm text-brand-textMuted">${stepsHtml}</ol>
      </div>

      <button class="w-full mt-2 pt-4 flex justify-center items-center gap-2 text-brand-primary font-bold text-sm hover:text-brand-primaryContainer transition-colors" onclick="toggleDetails(${idx}, this)">
        <span>Learn More</span> <i class="fa-solid fa-chevron-down transition-transform duration-300"></i>
      </button>
    `;
    recommendationsGrid.appendChild(card);
  });
}

window.toggleDetails = function(idx, btn) {
  const details = document.getElementById(`details-${idx}`);
  const icon = btn.querySelector('i');
  const span = btn.querySelector('span');
  
  if (details.classList.contains('hidden')) {
    details.classList.remove('hidden');
    span.textContent = 'Show Less';
    icon.classList.replace('fa-chevron-down', 'fa-chevron-up');
  } else {
    details.classList.add('hidden');
    span.textContent = 'Learn More';
    icon.classList.replace('fa-chevron-up', 'fa-chevron-down');
  }
}

function renderChart(userData) {
  chartWrapper.classList.remove('hidden');
  const ctx = document.getElementById('growthChart').getContext('2d');
  
  if (financialChart) {
    financialChart.destroy();
  }

  const duration = Math.min(userData.investmentDuration, 60);
  const months = Array.from({length: duration}, (_, i) => i + 1);
  
  const annualRate = 0.08; 
  const monthlyRate = annualRate / 12;
  const investment = userData.monthlyInvestment;

  const dataPoints = months.map(month => {
    return investment * ((Math.pow(1 + monthlyRate, month) - 1) / monthlyRate);
  });
  const rawInvestmentPoints = months.map(m => m * investment);

  financialChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: months.map(m => `Mo ${m}`),
      datasets: [
        {
          label: 'Projected Value (8% ROI)',
          data: dataPoints,
          borderColor: '#2e6862',
          backgroundColor: 'rgba(46, 104, 98, 0.1)',
          fill: true,
          tension: 0.4
        },
        {
          label: 'Total Invested',
          data: rawInvestmentPoints,
          borderColor: '#82a3af',
          borderDash: [5, 5],
          fill: false,
          tension: 0.4
        }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { position: 'top' } },
      scales: {
        y: { ticks: { callback: val => '$' + val } }
      }
    }
  });
}

// Chatbot Logic
chatbotToggle.addEventListener('click', () => {
  chatbotToggle.classList.add('hidden');
  chatbotWindow.classList.remove('hidden');
});

chatbotClose.addEventListener('click', () => {
  chatbotWindow.classList.add('hidden');
  chatbotToggle.classList.remove('hidden');
});

chatbotForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = chatbotInput.value.trim();
  if (!text) return;

  chatbotInput.value = '';
  
  appendMessage('user', text);
  chatHistory.push({ role: 'user', parts: [{ text }] });

  const loadingId = 'loading-' + Date.now();
  const loadingHtml = `
    <div id="${loadingId}" class="max-w-[85%] bg-white border border-brand-primary/10 shadow-sm text-brand-text p-4 rounded-2xl rounded-tl-sm self-start flex gap-1">
      <div class="w-2 h-2 bg-gray-400 rounded-full typing-dot"></div>
      <div class="w-2 h-2 bg-gray-400 rounded-full typing-dot"></div>
      <div class="w-2 h-2 bg-gray-400 rounded-full typing-dot"></div>
    </div>
  `;
  chatbotMessages.insertAdjacentHTML('beforeend', loadingHtml);
  scrollToBottom();

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        history: chatHistory.filter((_, i) => i > 0), 
        message: text 
      })
    });
    const result = await res.json();
    
    document.getElementById(loadingId).remove();

    if (result.success) {
      appendMessage('model', result.reply);
      chatHistory.push({ role: 'model', parts: [{ text: result.reply }] });
    } else {
      appendMessage('model', 'Error: ' + result.message);
    }
  } catch (error) {
    document.getElementById(loadingId)?.remove();
    appendMessage('model', 'Network error.');
  }
});

function appendMessage(role, text) {
  const isUser = role === 'user';
  const classes = isUser 
    ? 'bg-brand-primary text-white self-end rounded-br-sm' 
    : 'bg-white border border-brand-primary/10 shadow-sm text-brand-text self-start rounded-tl-sm';
    
  const div = document.createElement('div');
  div.className = `max-w-[85%] p-3 rounded-2xl text-sm ${classes}`;
  div.textContent = text;
  chatbotMessages.appendChild(div);
  scrollToBottom();
}

function scrollToBottom() {
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}
