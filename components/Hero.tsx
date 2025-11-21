import React from 'react';
import { ArrowRight, Zap, Shield, Smartphone } from 'lucide-react';
import { ViewState } from '../types';

interface HeroProps {
  onGetStarted: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  return (
    <div className="relative bg-slate-900 pt-20 pb-16 sm:pt-32 sm:pb-24 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
            <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl">
              <span className="block">Convert Your EA to</span>
              <span className="block text-emerald-500">Mobile Bot</span>
            </h1>
            <p className="mt-3 text-base text-gray-300 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
              Automate your mobile trading with our premium hosting service. Upload your strategy, get AI-powered optimization analysis, and trade 24/7 from the cloud.
            </p>
            <div className="mt-8 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0">
              <button
                onClick={onGetStarted}
                className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-emerald-600 hover:bg-emerald-700 md:py-4 md:text-lg md:px-10 transition-all shadow-lg hover:shadow-emerald-500/30"
              >
                Start Automating
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>
          </div>
          <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
            <div className="relative mx-auto w-full rounded-lg shadow-lg lg:max-w-md">
              <div className="relative block w-full bg-slate-800 rounded-lg overflow-hidden border border-slate-700 p-6">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="h-12 w-12 bg-emerald-500/20 rounded-full flex items-center justify-center">
                    <Smartphone className="h-6 w-6 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold">Active Mobile Bot</h3>
                    <p className="text-emerald-400 text-sm">Running • EURUSD • M15</p>
                  </div>
                </div>
                <div className="space-y-3">
                   <div className="flex justify-between items-center text-sm text-gray-400">
                     <span>Profit (Today)</span>
                     <span className="text-emerald-400 font-mono">+$142.50</span>
                   </div>
                   <div className="flex justify-between items-center text-sm text-gray-400">
                     <span>Trades</span>
                     <span className="text-white font-mono">12</span>
                   </div>
                   <div className="h-24 bg-slate-900/50 rounded mt-4 flex items-end space-x-1 p-2">
                      {[40, 60, 45, 70, 65, 80, 75, 90, 85, 95].map((h, i) => (
                        <div key={i} className="bg-emerald-500/40 flex-1 rounded-t" style={{ height: `${h}%` }}></div>
                      ))}
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Grid */}
      <div id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div className="pt-6">
            <div className="flow-root bg-slate-800 rounded-lg px-6 pb-8">
              <div className="-mt-6">
                <div className="inline-flex items-center justify-center p-3 bg-emerald-500 rounded-md shadow-lg">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-8 text-lg font-medium text-white tracking-tight">Instant Conversion</h3>
                <p className="mt-5 text-base text-gray-400">
                  Upload your MQL4/5 files and our AI converts configurations for mobile-optimized execution instantly.
                </p>
              </div>
            </div>
          </div>
          <div className="pt-6">
            <div className="flow-root bg-slate-800 rounded-lg px-6 pb-8">
              <div className="-mt-6">
                <div className="inline-flex items-center justify-center p-3 bg-emerald-500 rounded-md shadow-lg">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-8 text-lg font-medium text-white tracking-tight">99.9% Uptime VPS</h3>
                <p className="mt-5 text-base text-gray-400">
                  Your bots run on our enterprise-grade cloud infrastructure. No need to keep your phone on.
                </p>
              </div>
            </div>
          </div>
           <div className="pt-6">
            <div className="flow-root bg-slate-800 rounded-lg px-6 pb-8">
              <div className="-mt-6">
                <div className="inline-flex items-center justify-center p-3 bg-emerald-500 rounded-md shadow-lg">
                  <Smartphone className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-8 text-lg font-medium text-white tracking-tight">Remote Control</h3>
                <p className="mt-5 text-base text-gray-400">
                  Start, stop, and modify parameters from any mobile browser. Get push notifications on trade execution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
