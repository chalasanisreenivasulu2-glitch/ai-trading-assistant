import React, { useState } from 'react';
import { TrendingUp, Search, AlertCircle, BarChart3, DollarSign } from 'lucide-react';

export default function TradingAssistant() {
  const [ticker, setTicker] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [debugInfo, setDebugInfo] = useState('');

  const analyzeStock = async () => {
    if (!ticker.trim()) {
      setError('Please enter a stock ticker');
      return;
    }

    setLoading(true);
    setError('');
    setAnalysis(null);
    setDebugInfo('Starting analysis...');

    try {
      setDebugInfo('Connecting to backend server...');
      
      // Call our backend server instead of Anthropic API directly
      const response = await fetch("http://localhost:3001/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ticker: ticker.toUpperCase()
        })
      });

      setDebugInfo(`Response status: ${response.status}`);

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Backend Error:', errorData);
        throw new Error(`Backend Error: ${errorData.error || response.statusText}`);
      }

      const data = await response.json();
      console.log('Analysis Result:', data);
      
      setDebugInfo('Success!');
      setAnalysis(data);
      
    } catch (err) {
      console.error("Analysis error:", err);
      
      if (err.message.includes('Failed to fetch') || err.message.includes('NetworkError')) {
        setError('❌ Cannot connect to backend server. Make sure the backend is running on port 3001. Run: node server.js');
      } else {
        setError(`Error: ${err.message}. Check browser console (F12) for details.`);
      }
      
      setDebugInfo(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const getRecommendationColor = (rec) => {
    if (rec === 'BUY') return 'text-green-600 bg-green-50 border-green-200';
    if (rec === 'SELL') return 'text-red-600 bg-red-50 border-red-200';
    return 'text-yellow-600 bg-yellow-50 border-yellow-200';
  };

  const getConfidenceBadge = (conf) => {
    if (conf === 'HIGH') return 'bg-green-100 text-green-800';
    if (conf === 'LOW') return 'bg-red-100 text-red-800';
    return 'bg-yellow-100 text-yellow-800';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <TrendingUp className="w-10 h-10 text-blue-400" />
            <h1 className="text-4xl font-bold text-white">AI Trading Assistant</h1>
          </div>
          <p className="text-gray-300 text-lg">Indian Stock Market Analysis powered by real-time data</p>
          <p className="text-blue-300 text-sm mt-2">NSE / BSE Stock Analysis</p>
          <div className="mt-4 inline-block bg-yellow-900/30 border border-yellow-700 rounded-lg px-4 py-2">
            <p className="text-yellow-200 text-sm flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              For educational purposes only. Not financial advice.
            </p>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-6 border border-white/20">
          <div className="flex gap-4">
            <input
              type="text"
              value={ticker}
              onChange={(e) => setTicker(e.target.value.toUpperCase())}
              onKeyPress={(e) => e.key === 'Enter' && analyzeStock()}
              placeholder="Enter stock ticker (e.g., RELIANCE, TCS, INFY, HDFCBANK)"
              className="flex-1 px-6 py-4 rounded-xl bg-white/90 text-gray-900 text-lg font-medium placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-blue-400"
            />
            <button
              onClick={analyzeStock}
              disabled={loading}
              className="px-8 py-4 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-500 text-white rounded-xl font-semibold text-lg transition-all flex items-center gap-2 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>Analyzing...</>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  Analyze
                </>
              )}
            </button>
          </div>
          {debugInfo && (
            <div className="mt-4 p-3 bg-blue-500/20 border border-blue-400 rounded-lg text-blue-200 text-sm">
              Debug: {debugInfo}
            </div>
          )}
          {error && (
            <div className="mt-4 p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-200">
              {error}
            </div>
          )}
        </div>

        {analysis && (
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">{analysis.companyName}</h2>
                  <p className="text-gray-300 text-xl">{analysis.ticker}</p>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-bold text-white">{analysis.currentPrice}</p>
                  <p className={`text-lg font-medium ${analysis.priceChange?.startsWith('-') ? 'text-red-400' : 'text-green-400'}`}>
                    {analysis.priceChange}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={`p-6 rounded-xl border-2 ${getRecommendationColor(analysis.recommendation)}`}>
                  <p className="text-sm font-medium opacity-75 mb-1">Recommendation</p>
                  <p className="text-3xl font-bold">{analysis.recommendation}</p>
                </div>
                <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-white">
                  <p className="text-sm font-medium text-gray-300 mb-1">Target Price</p>
                  <p className="text-2xl font-bold">{analysis.targetPrice}</p>
                </div>
                <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-white">
                  <p className="text-sm font-medium text-gray-300 mb-1">Time Horizon</p>
                  <p className="text-2xl font-bold">{analysis.timeHorizon.replace('_', ' ')}</p>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getConfidenceBadge(analysis.confidence)}`}>
                  {analysis.confidence} CONFIDENCE
                </span>
                <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                  analysis.technicalIndicators.trend === 'BULLISH' ? 'bg-green-100 text-green-800' :
                  analysis.technicalIndicators.trend === 'BEARISH' ? 'bg-red-100 text-red-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {analysis.technicalIndicators.trend} TREND
                </span>
              </div>
            </div>

            <div className="bg-blue-500/10 backdrop-blur-lg rounded-2xl p-6 border border-blue-400/30">
              <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <BarChart3 className="w-6 h-6" />
                Executive Summary
              </h3>
              <p className="text-gray-200 text-lg leading-relaxed">{analysis.summary}</p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <DollarSign className="w-6 h-6" />
                Key Factors
              </h3>
              <ul className="space-y-3">
                {analysis.keyFactors.map((factor, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-200">
                    <span className="text-green-400 font-bold text-xl">✓</span>
                    <span className="text-lg">{factor}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <AlertCircle className="w-6 h-6 text-red-400" />
                Risk Factors
              </h3>
              <ul className="space-y-3">
                {analysis.risks.map((risk, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-200">
                    <span className="text-red-400 font-bold text-xl">⚠</span>
                    <span className="text-lg">{risk}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <h3 className="text-xl font-bold text-white mb-4">Technical Analysis</h3>
                <div className="space-y-3 text-gray-200">
                  <div>
                    <span className="font-semibold">Trend:</span> {analysis.technicalIndicators.trend}
                  </div>
                  {analysis.technicalIndicators.support && (
                    <div>
                      <span className="font-semibold">Support:</span> {analysis.technicalIndicators.support}
                    </div>
                  )}
                  {analysis.technicalIndicators.resistance && (
                    <div>
                      <span className="font-semibold">Resistance:</span> {analysis.technicalIndicators.resistance}
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <h3 className="text-xl font-bold text-white mb-4">Market Sentiment</h3>
                <p className="text-gray-200 mb-4">{analysis.fundamentals.sentiment}</p>
                <div className="pt-4 border-t border-white/10">
                  <p className="font-semibold text-white mb-2">Recent News:</p>
                  <p className="text-gray-300 text-sm">{analysis.fundamentals.recentNews}</p>
                </div>
              </div>
            </div>

            <div className="bg-red-900/20 backdrop-blur-lg rounded-2xl p-6 border border-red-700/50">
              <p className="text-red-200 text-sm">
                <strong>Disclaimer:</strong> This analysis is generated by AI for educational and informational purposes only. 
                It is not financial advice, investment advice, or a recommendation to buy or sell any security. 
                Always conduct your own research and consult with a qualified financial advisor before making investment decisions. 
                Past performance does not guarantee future results. Investing involves risk, including the potential loss of principal.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}