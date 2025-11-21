import React, { useState } from 'react';
import { Upload, Play, Square, Activity, AlertCircle, CheckCircle, Terminal } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { BotStatus, StrategyAnalysis } from '../types';
import { analyzeStrategyCode } from '../services/geminiService';

const MOCK_DATA = [
  { name: '00:00', profit: 100 },
  { name: '04:00', profit: 120 },
  { name: '08:00', profit: 115 },
  { name: '12:00', profit: 150 },
  { name: '16:00', profit: 180 },
  { name: '20:00', profit: 210 },
  { name: '23:59', profit: 245 },
];

export const Dashboard: React.FC = () => {
  const [bots, setBots] = useState<BotStatus[]>([
    { id: '1', name: 'Alpha Trend', status: 'RUNNING', profit: 245.50, winRate: 68, strategyType: 'Trend Following' },
    { id: '2', name: 'Scalper X', status: 'STOPPED', profit: 0, winRate: 0, strategyType: 'Scalping' },
  ]);
  const [isUploading, setIsUploading] = useState(false);
  const [analysis, setAnalysis] = useState<StrategyAnalysis | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [eaCode, setEaCode] = useState<string>("");

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadedFileName(file.name);
    setIsUploading(true);
    setAnalysis(null);

    const reader = new FileReader();
    reader.onload = async (e) => {
      const text = e.target?.result as string;
      setEaCode(text);
      
      // Call Gemini to analyze
      const result = await analyzeStrategyCode(text);
      setAnalysis(result);
      setIsUploading(false);
    };
    reader.readAsText(file);
  };

  const deployBot = () => {
    if (!analysis || !uploadedFileName) return;
    
    const newBot: BotStatus = {
      id: Date.now().toString(),
      name: uploadedFileName.split('.')[0] || 'New Bot',
      status: 'RUNNING',
      profit: 0,
      winRate: 0,
      strategyType: analysis.riskLevel + ' Risk Strategy'
    };
    setBots([...bots, newBot]);
    setAnalysis(null);
    setUploadedFileName(null);
    setEaCode("");
  };

  const toggleBotStatus = (id: string) => {
    setBots(bots.map(bot => {
      if (bot.id === id) {
        return { ...bot, status: bot.status === 'RUNNING' ? 'STOPPED' : 'RUNNING' };
      }
      return bot;
    }));
  };

  return (
    <div className="min-h-screen bg-slate-900 pt-20 px-4 sm:px-6 lg:px-8 pb-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Stats Overview */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          <div className="bg-slate-800 overflow-hidden shadow rounded-lg border border-slate-700 p-5">
            <dt className="text-sm font-medium text-gray-400 truncate">Total Profit (Today)</dt>
            <dd className="mt-1 text-3xl font-semibold text-emerald-400">$245.50</dd>
          </div>
          <div className="bg-slate-800 overflow-hidden shadow rounded-lg border border-slate-700 p-5">
            <dt className="text-sm font-medium text-gray-400 truncate">Active Bots</dt>
            <dd className="mt-1 text-3xl font-semibold text-white">{bots.filter(b => b.status === 'RUNNING').length}</dd>
          </div>
          <div className="bg-slate-800 overflow-hidden shadow rounded-lg border border-slate-700 p-5">
            <dt className="text-sm font-medium text-gray-400 truncate">Total Trades</dt>
            <dd className="mt-1 text-3xl font-semibold text-white">142</dd>
          </div>
           <div className="bg-slate-800 overflow-hidden shadow rounded-lg border border-slate-700 p-5">
            <dt className="text-sm font-medium text-gray-400 truncate">Uptime</dt>
            <dd className="mt-1 text-3xl font-semibold text-emerald-400">100%</dd>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Chart Section */}
          <div className="lg:col-span-2 bg-slate-800 rounded-lg shadow border border-slate-700 p-6">
            <h3 className="text-lg font-medium leading-6 text-white mb-4">Performance Overview</h3>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={MOCK_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', color: '#fff' }}
                  />
                  <Line type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Deploy New Bot Section */}
          <div className="bg-slate-800 rounded-lg shadow border border-slate-700 p-6">
            <h3 className="text-lg font-medium leading-6 text-white mb-4">Convert & Deploy EA</h3>
            
            {!analysis ? (
              <div className="space-y-4">
                <div className="border-2 border-dashed border-slate-600 rounded-lg p-6 text-center hover:border-emerald-500 transition-colors cursor-pointer relative">
                  <input 
                    type="file" 
                    accept=".mq4,.mq5,.txt" 
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={handleFileUpload}
                    disabled={isUploading}
                  />
                  <Upload className="mx-auto h-12 w-12 text-gray-400" />
                  <p className="mt-2 text-sm text-gray-400">Upload .mq4, .mq5 or .txt file</p>
                </div>
                {isUploading && (
                  <div className="flex items-center justify-center space-x-2 text-emerald-400 animate-pulse">
                    <Activity className="h-5 w-5" />
                    <span>Analyzing strategy with Gemini AI...</span>
                  </div>
                )}
                <p className="text-xs text-gray-500 text-center">
                  Our AI will analyze your code to optimize it for mobile hosting latency and reliability.
                </p>
              </div>
            ) : (
              <div className="space-y-4 animate-fade-in">
                <div className="bg-slate-700/50 rounded-lg p-4 border border-slate-600">
                  <div className="flex items-center mb-2">
                    <Terminal className="h-5 w-5 text-emerald-400 mr-2" />
                    <span className="font-bold text-white">Analysis Complete</span>
                  </div>
                  <p className="text-sm text-gray-300 mb-2 italic">"{analysis.summary}"</p>
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-xs text-gray-400">Risk Level:</span>
                    <span className={`text-xs font-bold px-2 py-1 rounded ${analysis.riskLevel === 'High' ? 'bg-red-500/20 text-red-400' : analysis.riskLevel === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                      {analysis.riskLevel}
                    </span>
                  </div>
                  <div className="space-y-1">
                    {analysis.recommendations.map((rec, idx) => (
                      <div key={idx} className="flex items-start text-xs text-gray-400">
                        <CheckCircle className="h-3 w-3 mr-1 mt-0.5 text-emerald-500 flex-shrink-0" />
                        <span>{rec}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex space-x-3">
                  <button 
                    onClick={deployBot}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-2 px-4 rounded-md text-sm font-medium transition-colors"
                  >
                    Deploy Bot
                  </button>
                   <button 
                    onClick={() => { setAnalysis(null); setUploadedFileName(null); }}
                    className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-2 px-4 rounded-md text-sm font-medium transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Active Bots List */}
        <div className="mt-8">
          <h3 className="text-lg font-medium leading-6 text-white mb-4">Your Mobile Bots</h3>
          <div className="bg-slate-800 shadow overflow-hidden sm:rounded-md border border-slate-700">
            <ul className="divide-y divide-slate-700">
              {bots.map((bot) => (
                <li key={bot.id} className="px-6 py-4 flex items-center justify-between hover:bg-slate-700/50 transition-colors">
                  <div className="flex items-center">
                    <div className={`h-3 w-3 rounded-full mr-4 ${bot.status === 'RUNNING' ? 'bg-emerald-400 animate-pulse' : bot.status === 'ANALYZING' ? 'bg-yellow-400' : 'bg-red-400'}`}></div>
                    <div>
                      <p className="text-sm font-medium text-white">{bot.name}</p>
                      <p className="text-xs text-gray-400">{bot.strategyType}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-6">
                    <div className="text-right hidden sm:block">
                      <p className="text-sm text-emerald-400 font-mono font-medium">
                        {bot.profit >= 0 ? '+' : ''}{bot.profit.toFixed(2)} USD
                      </p>
                      <p className="text-xs text-gray-500">Profit</p>
                    </div>
                    <button 
                      onClick={() => toggleBotStatus(bot.id)}
                      className={`p-2 rounded-full ${bot.status === 'RUNNING' ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' : 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30'}`}
                    >
                      {bot.status === 'RUNNING' ? <Square className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
};
