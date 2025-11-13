// server.js - Backend proxy server for Trading Assistant
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
const CACHE_DURATION = parseInt(process.env.CACHE_DURATION) || 300000; // 5 minutes
const MIN_REQUEST_INTERVAL = parseInt(process.env.MIN_REQUEST_INTERVAL) || 2000; // 2 seconds

// Validate API key on startup
if (!ANTHROPIC_API_KEY || ANTHROPIC_API_KEY === 'your_api_key_here') {
  console.error('❌ ERROR: ANTHROPIC_API_KEY not set in .env file');
  console.error('Please create a .env file and add your API key:');
  console.error('ANTHROPIC_API_KEY=sk-ant-api03-...');
  process.exit(1);
}

// Track last request time to prevent rate limiting
let lastRequestTime = 0;

// Cache for storing analysis results
const analysisCache = new Map();

app.post('/api/analyze', async (req, res) => {
  try {
    const { ticker } = req.body;
    
    if (!ticker) {
      return res.status(400).json({ error: 'Ticker symbol is required' });
    }
    
    // Check cache first
    const cacheKey = ticker.toUpperCase();
    const cachedData = analysisCache.get(cacheKey);
    
    if (cachedData && Date.now() - cachedData.timestamp < CACHE_DURATION) {
      const ageSeconds = Math.round((Date.now() - cachedData.timestamp) / 1000);
      console.log(`✅ Cache hit for ${ticker} (age: ${ageSeconds}s)`);
      return res.json({
        ...cachedData.data,
        cached: true,
        cacheAge: ageSeconds
      });
    }
    
    console.log(`❌ Cache miss for ${ticker} - fetching fresh data`);
    
    // Rate limiting check
    const now = Date.now();
    const timeSinceLastRequest = now - lastRequestTime;
    if (timeSinceLastRequest < MIN_REQUEST_INTERVAL) {
      const waitTime = MIN_REQUEST_INTERVAL - timeSinceLastRequest;
      console.log(`⏳ Rate limiting: waiting ${waitTime}ms before next request`);
      await new Promise(resolve => setTimeout(resolve, waitTime));
    }
    lastRequestTime = Date.now();
    
    console.log(`\n📊 Analyzing stock: ${ticker}`);
    
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4000,
        messages: [
          {
            role: "user",
            content: `You are an expert financial analyst. Analyze the Indian stock "${ticker}" (NSE/BSE).

CRITICAL: Respond ONLY with a valid JSON object. No markdown, no explanation, no preamble. Just the raw JSON.

Required JSON structure:
{
  "ticker": "${ticker}",
  "companyName": "company name",
  "currentPrice": "₹price",
  "priceChange": "percentage",
  "recommendation": "BUY or SELL or HOLD",
  "confidence": "HIGH or MEDIUM or LOW",
  "targetPrice": "₹range",
  "timeHorizon": "SHORT_TERM or MEDIUM_TERM or LONG_TERM",
  "keyFactors": ["reason1", "reason2", "reason3"],
  "risks": ["risk1", "risk2", "risk3"],
  "technicalIndicators": {
    "trend": "BULLISH or BEARISH or NEUTRAL",
    "support": "₹level",
    "resistance": "₹level"
  },
  "fundamentals": {
    "sentiment": "description",
    "recentNews": "summary"
  },
  "summary": "brief summary"
}`
          }
        ],
        tools: [
          {
            "type": "web_search_20250305",
            "name": "web_search"
          }
        ]
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('API Error Response:', JSON.stringify(errorData, null, 2));
      return res.status(response.status).json({ 
        error: `API returned ${response.status}: ${errorData.error?.message || 'Unknown error'}`,
        fullError: errorData
      });
    }

    const data = await response.json();
    
    console.log('Raw API response received');
    
    let fullText = data.content
      .map(item => (item.type === "text" ? item.text : ""))
      .filter(Boolean)
      .join("\n");
    
    console.log('Extracted text from response');
    
    // Remove markdown code blocks and trim
    fullText = fullText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    // Try to find JSON object in the text
    const jsonMatch = fullText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      fullText = jsonMatch[0];
    }
    
    console.log('Cleaned text for parsing');
    
    let parsed;
    try {
      parsed = JSON.parse(fullText);
      console.log('✅ Parsed successfully!');
    } catch (parseError) {
      console.error('❌ JSON Parse Error:', parseError.message);
      console.error('Failed to parse text:', fullText.substring(0, 200));
      throw new Error(`Failed to parse JSON: ${parseError.message}`);
    }
    
    console.log('Sending response to client');
    
    // Store in cache
    analysisCache.set(cacheKey, {
      data: parsed,
      timestamp: Date.now()
    });
    console.log(`💾 Cached result for ${ticker}`);
    
    res.json({
      ...parsed,
      cached: false
    });
    
  } catch (error) {
    console.error('Server error:', error);
    console.error('Error details:', {
      message: error.message,
      stack: error.stack
    });
    res.status(500).json({ 
      error: error.message,
      details: 'Check server console for full error details'
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    cacheSize: analysisCache.size
  });
});

app.listen(PORT, () => {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`🚀 AI Trading Assistant Backend Server`);
  console.log(`${'='.repeat(60)}`);
  console.log(`📡 Server running on: http://localhost:${PORT}`);
  console.log(`🔗 API endpoint: http://localhost:${PORT}/api/analyze`);
  console.log(`💚 Health check: http://localhost:${PORT}/health`);
  console.log(`⏱️  Cache duration: ${CACHE_DURATION / 1000}s`);
  console.log(`⏳ Rate limit interval: ${MIN_REQUEST_INTERVAL}ms`);
  console.log(`${'='.repeat(60)}\n`);
});