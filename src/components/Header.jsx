import React from 'react';
import logo from '../assets/react.svg';
import { Sparkles, Stars, Zap } from 'lucide-react';

const Header = () => {
  return (
    <header className="w-full py-5 px-4 flex justify-center items-center bg-gradient-to-r from-purple-600/10 via-indigo-500/10 to-blue-500/10 backdrop-blur-md shadow-lg border-b border-white/20 sticky top-0 z-10">
      <div className="max-w-7xl w-full flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full blur-sm opacity-70 animate-pulse"></div>
            <div className="relative bg-white p-2 rounded-full shadow-md">
              <img src={logo} alt="Logo" className="h-8 w-8" />
            </div>
          </div>

          <div>
            <h1 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 flex items-center gap-2">
              DreamCanvas <span className="hidden md:inline">AI</span>
              <Sparkles className="w-5 h-5 text-indigo-500 animate-pulse" />
            </h1>
            <p className="text-xs md:text-sm text-gray-600 hidden md:block">
              Transform imagination into stunning visuals
            </p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className="px-3 py-1.5 text-sm text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-full transition-colors duration-200 font-medium flex items-center gap-1.5">
            <Stars className="w-4 h-4" />
            Gallery
          </button>

          <button className="px-4 py-1.5 text-sm text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 rounded-full transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center gap-1.5">
            <Zap className="w-4 h-4" />
            Create Now
          </button>
        </div>

        <div className="md:hidden">
          <button className="p-2 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-full transition-colors duration-200">
            <Zap className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
