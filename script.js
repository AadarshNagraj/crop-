// Sample crop data
const cropData = {
    predictions: {
        'Clay-Low-Cool': { crop: 'Wheat', solution: 'Add organic manure and maintain proper irrigation' },
        'Clay-High-Warm': { crop: 'Rice', solution: 'Ensure proper water management and use nitrogen fertilizers' },
        'Loam-Medium-Moderate': { crop: 'Corn', solution: 'Use balanced fertilizers and maintain soil moisture' },
        'Sandy-Low-Hot': { crop: 'Millets', solution: 'Use drought-resistant varieties and organic compost' }
    },
    prices: [
        { crop: 'Wheat', min: 1900, avg: 2100, max: 2300, trend: 'up' },
        { crop: 'Rice', min: 2500, avg: 2800, max: 3200, trend: 'stable' },
        { crop: 'Corn', min: 1700, avg: 1950, max: 2200, trend: 'up' },
        { crop: 'Soybean', min: 3500, avg: 3800, max: 4200, trend: 'down' },
        { crop: 'Cotton', min: 5500, avg: 6000, max: 6500, trend: 'stable' }
    ]
};

// Chatbot responses
const chatbotResponses = {
    'how to use': 'This app helps farmers with crop predictions, market prices, fertilizers, transport, and government schemes. Navigate through sections using the menu.',
    'crop prediction': 'Go to Crop Prediction section, enter soil type, rainfall, and temperature to get suitable crop suggestions.',
    'market prices': 'Check the Market Prices section for current crop prices with minimum, average, and maximum rates.',
    'fertilizers': 'The Fertilizers section provides details about different fertilizers, their prices, and usage for various crops.',
    'transport': 'Transport section has contact details of transporters with their rates for local, state, and national transport.',
    'government schemes': 'Government Schemes section lists available schemes like PM-KISAN, Soil Health Card, and Crop Insurance.',
    'login': 'Use the login page to access your account. If you don\'t have an account, click on register.',
    'default': 'I\'m here to help! Ask me about crop prediction, market prices, fertilizers, transport, or government schemes.'
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Login functionality
    const loginForm = document.querySelector('.login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            login();
        });
    }

    // Populate price table
    populatePriceTable();

    // Prediction form
    const predictionForm = document.getElementById('predictionForm');
    if (predictionForm) {
        predictionForm.addEventListener('submit', function(e) {
            e.preventDefault();
            predictCrop();
        });
    }

    // Chatbot functionality
    setupChatbot();
}

function login() {
    // Simulate login process
    document.getElementById('loginPage').classList.remove('active');
    document.getElementById('dashboard').classList.add('active');
    
    // Show welcome message
    setTimeout(() => {
        alert('Welcome to AgriSmart! Explore agricultural solutions.');
    }, 500);
}

function populatePriceTable() {
    const tableBody = document.getElementById('priceTableBody');
    if (!tableBody) return;

    tableBody.innerHTML = '';
    
    cropData.prices.forEach(price => {
        const row = document.createElement('tr');
        const trendIcon = price.trend === 'up' ? '📈' : price.trend === 'down' ? '📉' : '➡️';
        
        row.innerHTML = `
            <td>${price.crop}</td>
            <td>₹${price.min}/quintal</td>
            <td>₹${price.avg}/quintal</td>
            <td>₹${price.max}/quintal</td>
            <td>${trendIcon}</td>
        `;
        tableBody.appendChild(row);
    });
}

function predictCrop() {
    const soilType = document.querySelector('select').value;
    const rainfall = document.querySelector('input[type="number"]:nth-of-type(1)').value;
    const temperature = document.querySelector('input[type="number"]:nth-of-type(2)').value;

    // Simple prediction logic
    let rainfallCategory = rainfall < 500 ? 'Low' : rainfall < 1000 ? 'Medium' : 'High';
    let tempCategory = temperature < 20 ? 'Cool' : temperature < 30 ? 'Moderate' : 'Warm';
    
    const key = `${soilType}-${rainfallCategory}-${tempCategory}`;
    const prediction = cropData.predictions[key] || {
        crop: 'Multiple crops suitable',
        solution: 'Consult local agricultural officer for specific recommendations'
    };

    const resultDiv = document.getElementById('predictionResult');
    resultDiv.innerHTML = `
        <div class="prediction-result">
            <h4>Recommended Crop: ${prediction.crop}</h4>
            <p><strong>Solution:</strong> ${prediction.solution}</p>
            <div class="recommendations">
                <h5>Additional Recommendations:</h5>
                <ul>
                    <li>Test soil pH regularly</li>
                    <li>Use certified seeds</li>
                    <li>Follow crop rotation</li>
                    <li>Monitor weather forecasts</li>
                </ul>
            </div>
        </div>
    `;
}

function setupChatbot() {
    const chatbotToggle = document.getElementById('chatbotToggle');
    const closeChatbot = document.getElementById('closeChatbot');
    const sendMessage = document.getElementById('sendMessage');
    const userInput = document.getElementById('userInput');
    const chatMessages = document.getElementById('chatMessages');
    const chatbot = document.getElementById('chatbot');

    if (chatbotToggle) {
        chatbotToggle.addEventListener('click', () => {
            chatbot.classList.add('active');
        });
    }

    if (closeChatbot) {
        closeChatbot.addEventListener('click', () => {
            chatbot.classList.remove('active');
        });
    }

    function sendUserMessage() {
        const message = userInput.value.trim();
        if (message) {
            // Add user message
            const userMsg = document.createElement('div');
            userMsg.className = 'user-message';
            userMsg.style.cssText = 'background: #3498db; color: white; padding: 10px 15px; border-radius: 10px; margin-bottom: 10px; margin-left: 20%; max-width: 80%;';
            userMsg.textContent = message;
            chatMessages.appendChild(userMsg);

            // Get and add bot response
            const response = getBotResponse(message);
            setTimeout(() => {
                const botMsg = document.createElement('div');
                botMsg.className = 'bot-message';
                botMsg.textContent = response;
                chatMessages.appendChild(botMsg);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 500);

            userInput.value = '';
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
    }

    if (sendMessage) {
        sendMessage.addEventListener('click', sendUserMessage);
    }

    if (userInput) {
        userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendUserMessage();
            }
        });
    }
}

function getBotResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    for (const [key, response] of Object.entries(chatbotResponses)) {
        if (lowerMessage.includes(key)) {
            return response;
        }
    }
    
    return chatbotResponses.default;
}

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
