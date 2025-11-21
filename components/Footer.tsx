import React from 'react';
import { Smartphone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center mb-8">
           <Smartphone className="h-6 w-6 text-emerald-500 mr-2" />
           <span className="text-xl font-bold text-white">Trading On-The-Go</span>
        </div>
        <div className="flex justify-center space-x-6 mb-8">
          <a href="#" className="text-gray-400 hover:text-emerald-400">Terms</a>
          <a href="#" className="text-gray-400 hover:text-emerald-400">Privacy</a>
          <a href="#" className="text-gray-400 hover:text-emerald-400">Status</a>
          <a href="#" className="text-gray-400 hover:text-emerald-400">API</a>
        </div>
        <div className="text-center">
          <p className="text-base text-gray-500">
            &copy; {new Date().getFullYear()} Trading On-The-Go Inc. All rights reserved.
          </p>
          <p className="text-xs text-gray-600 mt-2">
            Trading involves risk. Past performance is not indicative of future results.
          </p>
        </div>
      </div>
    </footer>
  );
};
