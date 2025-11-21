import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Dashboard } from './components/Dashboard';
import { ChatSupport } from './components/ChatSupport';
import { Footer } from './components/Footer';
import { ViewState } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.LANDING);

  return (
    <div className="bg-slate-900 min-h-screen text-gray-100 font-sans selection:bg-emerald-500 selection:text-white">
      <Navbar currentView={currentView} onChangeView={setCurrentView} />
      
      <main className="flex-grow">
        {currentView === ViewState.LANDING ? (
          <>
            <Hero onGetStarted={() => setCurrentView(ViewState.DASHBOARD)} />
            <div id="pricing" className="py-24 bg-slate-900">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                  <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Simple Pricing</h2>
                  <p className="mt-4 text-xl text-gray-400">Start small and scale your trading operation.</p>
                </div>
                <div className="mt-12 space-y-4 sm:mt-16 sm:space-y-0 sm:grid sm:grid-cols-3 sm:gap-6 lg:max-w-4xl lg:mx-auto xl:max-w-none xl:mx-0 xl:grid-cols-3">
                  {['Starter', 'Pro', 'Enterprise'].map((plan, i) => (
                    <div key={plan} className="border border-slate-700 rounded-lg shadow-sm divide-y divide-slate-700 bg-slate-800">
                      <div className="p-6">
                        <h2 className="text-lg leading-6 font-medium text-white">{plan}</h2>
                        <p className="mt-4">
                          <span className="text-4xl font-extrabold text-white">${(i + 1) * 19}</span>
                          <span className="text-base font-medium text-gray-400">/mo</span>
                        </p>
                        <button 
                           onClick={() => setCurrentView(ViewState.DASHBOARD)}
                           className="mt-8 block w-full bg-emerald-600 border border-transparent rounded-md py-2 text-sm font-semibold text-white text-center hover:bg-emerald-700"
                        >
                          Get started
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        ) : (
          <Dashboard />
        )}
      </main>
      
      <Footer />
      <ChatSupport />
    </div>
  );
};

export default App;
