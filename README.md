# 🚀 AI Trading Assistant

An intelligent stock market analysis tool powered by Claude AI, designed specifically for the Indian stock market (NSE/BSE). Get real-time AI-powered buy/sell recommendations, technical analysis, and market sentiment for Indian stocks.

![Trading Assistant](https://img.shields.io/badge/React-18.x-blue)
![Node.js](https://img.shields.io/badge/Node.js-14%2B-green)
![License](https://img.shields.io/badge/license-MIT-blue)

## ✨ Features

- 📊 **Real-time Stock Analysis** - Powered by Claude AI with web search capabilities
- 🇮🇳 **Indian Market Focus** - Specialized for NSE/BSE listed stocks
- 💹 **Comprehensive Recommendations** - Buy/Sell/Hold with confidence levels
- 📈 **Technical Analysis** - Trend analysis, support & resistance levels
- 📰 **Market Sentiment** - Latest news and market sentiment analysis
- ⚡ **Smart Caching** - 5-minute cache for faster repeated queries
- 🎨 **Modern UI** - Beautiful gradient interface with responsive design
- ⚠️ **Risk Assessment** - Detailed risk factors for informed decisions

## 🛠️ Tech Stack

**Frontend:**
- React 18
- Tailwind CSS
- Lucide React Icons

**Backend:**
- Node.js
- Express.js
- Anthropic Claude API
- dotenv for environment variables

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Anthropic API Key** - [Get one here](https://console.anthropic.com)

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/ai-trading-assistant.git
cd ai-trading-assistant
```

### 2. Install Dependencies

```bash
# Install all dependencies
npm install

# Install backend dependencies
npm install express cors dotenv
```

### 3. Setup Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your Anthropic API key:

```bash
ANTHROPIC_API_KEY=sk-ant-api03-your-actual-key-here
PORT=3001
CACHE_DURATION=300000
MIN_REQUEST_INTERVAL=2000
```

**Get your API key from:** https://console.anthropic.com

### 4. Start the Application

Open **two terminal windows**:

**Terminal 1 - Backend Server:**
```bash
node server.js
```

You should see:
```
🚀 AI Trading Assistant Backend Server
📡 Server running on: http://localhost:3001
```

**Terminal 2 - Frontend:**
```bash
npm start
```

The application will open at `http://localhost:3000`

## 📖 Usage

1. **Enter Stock Ticker** - Type an Indian stock symbol (e.g., RELIANCE, TCS, INFY)
2. **Click Analyze** - Wait 10-20 seconds for AI analysis
3. **View Results** - See comprehensive analysis with recommendations
4. **Repeated Queries** - Same stock within 5 minutes loads instantly from cache

### Popular Stock Tickers to Try

| Ticker | Company Name |
|--------|-------------|
| **RELIANCE** | Reliance Industries |
| **TCS** | Tata Consultancy Services |
| **INFY** | Infosys |
| **HDFCBANK** | HDFC Bank |
| **ICICIBANK** | ICICI Bank |
| **TATAMOTORS** | Tata Motors |
| **WIPRO** | Wipro |
| **BHARTIARTL** | Bharti Airtel |
| **ITC** | ITC Limited |
| **SBIN** | State Bank of India |

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `ANTHROPIC_API_KEY` | Your Anthropic API key | **Required** |
| `PORT` | Backend server port | 3001 |
| `CACHE_DURATION` | Cache lifetime in milliseconds | 300000 (5 min) |
| `MIN_REQUEST_INTERVAL` | Rate limit interval in milliseconds | 2000 (2 sec) |

### Rate Limiting

- **API Calls:** 60 seconds between new stock analyses (Anthropic API limit)
- **Cached Results:** Instant for repeated queries within 5 minutes
- **Cache Auto-expire:** Results refresh after 5 minutes automatically

## 🏗️ Project Structure

```
ai-trading-assistant/
├── public/
│   └── index.html           # HTML template with Tailwind CDN
├── src/
│   ├── App.js               # Main React component
│   ├── index.js             # React entry point
│   └── index.css            # Global styles
├── server.js                # Backend API server with caching
├── .env                     # Environment variables (NOT in git)
├── .env.example             # Example environment file
├── .gitignore               # Git ignore rules
├── package.json             # Project dependencies
├── tailwind.config.js       # Tailwind configuration
└── README.md                # This file
```

## 🔒 Security

- ✅ API keys stored in `.env` file (excluded from git)
- ✅ `.gitignore` configured to exclude sensitive files
- ✅ Backend proxy prevents API key exposure to frontend
- ✅ CORS enabled for secure local development
- ✅ Environment variables validated on startup

**Never commit your `.env` file or share your API key publicly!**

## ⚠️ Important Disclaimers

**This tool is for educational and informational purposes only.**

- ❌ **NOT** financial advice
- ❌ **NOT** investment advice  
- ❌ **NOT** a recommendation to buy or sell securities
- ✅ Always conduct your own research
- ✅ Consult qualified financial advisors before investing
- ✅ Understand all risks involved in stock trading

**Past performance does not guarantee future results. Investing involves risk, including potential loss of principal.**

## 🐛 Troubleshooting

### "API Key Error" or "invalid x-api-key"

**Problem:** API key is missing or incorrect

**Solution:**
- Ensure `.env` file exists in project root
- Verify API key is correct and starts with `sk-ant-api03-`
- Check if key is active at https://console.anthropic.com
- Make sure you saved the `.env` file after editing

### "Failed to Fetch" or "Cannot connect to backend"

**Problem:** Backend server is not running

**Solution:**
- Make sure you started the backend: `node server.js`
- Check if port 3001 is available (not used by another app)
- Verify backend console shows: "🚀 AI Trading Assistant Backend Server"

### "Rate Limit Error" or Long Wait Times

**Problem:** Anthropic API has rate limits

**Solution:**
- Wait 60 seconds between analyzing different stocks
- Same stock within 5 minutes? Results come from cache instantly
- Consider upgrading your Anthropic API tier for higher limits

### Tailwind Styles Not Working

**Problem:** Tailwind CSS not loading

**Solution:**
- Check `public/index.html` has Tailwind CDN:
  ```html
  <script src="https://cdn.tailwindcss.com"></script>
  ```
- Or install Tailwind properly: `npm install -D tailwindcss`

### "ANTHROPIC_API_KEY not set in .env file"

**Problem:** `.env` file missing or incorrectly named

**Solution:**
- File must be named exactly `.env` (with the dot)
- Must be in project root folder (same level as `server.js`)
- Copy from `.env.example` if needed: `cp .env.example .env`

## 📝 Development

### Available Scripts

```bash
# Start React development server (port 3000)
npm start

# Start backend server (port 3001)
node server.js

# Build for production
npm run build

# Run tests
npm test
```

### Adding New Features

Contributions are welcome! To add features:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/AmazingFeature`
3. Make your changes
4. Test thoroughly
5. Commit: `git commit -m 'Add AmazingFeature'`
6. Push: `git push origin feature/AmazingFeature`
7. Open a Pull Request

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the Project
2. Create your Feature Branch
3. Commit your Changes
4. Push to the Branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Anthropic** for providing Claude AI API
- **React** team for the amazing framework
- **Tailwind CSS** for beautiful utility-first styling
- **Lucide** for clean and modern icons
- All contributors and users of this project



Project Link: [https://github.com/chalasanisreenivasulu2-glitch/ai-trading-assistant](https://github.com/yourusername/ai-trading-assistant)

## 🌟 Show Your Support

If you find this project helpful, please consider:
- ⭐ Starring the repository
- 🐛 Reporting bugs and issues
- 💡 Suggesting new features
- 🤝 Contributing to the code

---

**Made with ❤️ for the Indian stock market community**

**Disclaimer:** This is an educational project. Always consult with financial professionals before making investment decisions.#   a i - t r a d i n g - a s s i s t a n t  
 