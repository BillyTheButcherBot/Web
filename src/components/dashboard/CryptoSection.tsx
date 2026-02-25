'use client';

import { useState, useEffect } from 'react';
import { FaBitcoin, FaYoutube, FaArrowUp, FaArrowDown, FaChartLine } from 'react-icons/fa';

interface CryptoData {
  name: string;
  symbol: string;
  price: number;
  change24h: number;
}

interface YouTubeAnalysis {
  title: string;
  channel: string;
  sentiment: 'bullish' | 'bearish' | 'neutral';
  date: string;
}

export default function CryptoSection() {
  const [crypto, setCrypto] = useState<CryptoData[]>([]);
  const [analyses, setAnalyses] = useState<YouTubeAnalysis[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data for demo - in production, use CoinGecko API
    setCrypto([
      { name: 'Bitcoin', symbol: 'BTC', price: 62970, change24h: -5.07 },
      { name: 'Ethereum', symbol: 'ETH', price: 1817, change24h: -5.80 },
      { name: 'Solana', symbol: 'SOL', price: 76.60, change24h: -5.37 },
    ]);

    // Mock YouTube analyses - Updated: 24.02.2026
    setAnalyses([
      { title: "Bitcoin RSI hits lowest ever - Bottom in sight?", channel: 'CoinBureau', sentiment: 'neutral', date: '24.02.2026' },
      { title: "$875M liquidated as Trump tariffs trigger crypto crash", channel: 'The Crypto Basic', sentiment: 'bearish', date: '24.02.2026' },
      { title: 'Bank of America CEO: $6T could flow into stablecoins', channel: 'AltCoin Buzz', sentiment: 'bullish', date: '24.02.2026' },
      { title: 'Metaplanet raises $137M - Japan goes all-in on Bitcoin', channel: 'Crypto Basic', sentiment: 'bullish', date: '24.02.2026' },
      { title: 'Coinbase threatens to pull Senate crypto bill support', channel: 'CoinBureau', sentiment: 'neutral', date: '24.02.2026' },
      { title: 'Altcoins starting to outperform Bitcoin', channel: 'AltCoin Buzz', sentiment: 'bullish', date: '24.02.2026' },
      { title: 'Barclays makes first stablecoin investment in Ubyx', channel: 'The Crypto Basic', sentiment: 'bullish', date: '24.02.2026' },
    ]);

    setLoading(false);
  }, []);

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'bullish': return 'text-green-400 bg-green-400/10';
      case 'bearish': return 'text-red-400 bg-red-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  if (loading) {
    return (
      <div className="rounded-sm border border-stroke bg-white p-6 shadow-default dark:border-strokedark dark:bg-boxdark">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-sm border border-stroke bg-white p-6 shadow-default dark:border-strokedark dark:bg-boxdark">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-black dark:text-white flex items-center gap-2">
          <FaBitcoin className="text-orange-500" />
          Crypto & Bitcoin
        </h3>
        <span className="text-xs text-gray-500">Live Daten</span>
      </div>

      {/* Crypto Prices */}
      <div className="mb-6 grid grid-cols-1 gap-4">
        {crypto.map((coin) => (
          <div key={coin.symbol} className="flex items-center justify-between rounded-lg bg-gray-50 p-3 dark:bg-[#1e1e2d]">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-500/20">
                <span className="text-sm font-bold text-orange-500">{coin.symbol[0]}</span>
              </div>
              <div>
                <p className="font-medium text-black dark:text-white">{coin.name}</p>
                <p className="text-xs text-gray-500">{coin.symbol}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-bold text-black dark:text-white">${coin.price.toLocaleString()}</p>
              <p className={`flex items-center justify-end text-xs ${coin.change24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {coin.change24h >= 0 ? <FaArrowUp className="mr-1" /> : <FaArrowDown className="mr-1" />}
                {Math.abs(coin.change24h)}%
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* YouTube Analyses */}
      <div>
        <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-black dark:text-white">
          <FaYoutube className="text-red-500" />
          YouTube Analysen
        </h4>
        <div className="space-y-3">
          {analyses.map((analysis, idx) => (
            <div key={idx} className="rounded-lg border border-gray-200 p-3 dark:border-gray-700">
              <p className="text-sm font-medium text-black dark:text-white mb-1">{analysis.title}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">{analysis.channel} • {analysis.date}</span>
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${getSentimentColor(analysis.sentiment)}`}>
                  {analysis.sentiment}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
